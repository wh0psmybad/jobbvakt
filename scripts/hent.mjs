// Henter dagens stillinger fra NAV og Jobbnorge, og skriver dem til docs/data. Ingen avhengigheter (Node 20+).
import { readFile, writeFile, mkdir, readdir, unlink, appendFile } from 'node:fs/promises';
import { finnKomp, vurder, KOMP, NIVA } from '../docs/match.js?v=4';
import { veierFor } from '../docs/veier.js';

const NAV = process.env.NAV_BASE || 'https://pam-stilling-feed.nav.no';
const JN = process.env.JOBBNORGE_URL || 'https://publicapi.jobbnorge.no/v3/Jobs';
const ROT = process.env.ROT || new URL('..', import.meta.url).pathname;
const DATA = ROT + '/docs/data', TILSTAND = ROT + '/data/tilstand.json';
const DAGER = 21, ETTERSLEP = 3;
const na = process.env.NA ? new Date(process.env.NA) : new Date();
const UA = { 'User-Agent': 'jobbvakt (personlig jobbsok, GitHub Actions)' };

const oslo = d => Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Oslo', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit' }).formatToParts(d).map(p => [p.type, p.value]));
const dag = d => { const o = oslo(d); return `${o.year}-${o.month}-${o.day}`; };
const pluss = (s, n) => new Date(Date.parse(s + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const idag = dag(na), time = +oslo(na).hour;
// GitHub kan forsinke kveldskjøringen til etter midnatt; da gjelder rapporten fortsatt dagen før.
const rapportdag = time < 5 ? pluss(idag, -1) : idag;

const lesJson = async (f, std) => { try { return JSON.parse(await readFile(f, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return std; throw e; } };
const vent = ms => new Promise(r => setTimeout(r, ms));
async function hent(url, headers = {}) {
  for (let i = 0; ; i++) {
    let r, feil;
    try { r = await fetch(url, { headers: { ...UA, ...headers }, signal: AbortSignal.timeout(60000) }); } catch (e) { feil = e; }
    if (r && (r.ok || r.status === 304 || r.status === 404)) return r;
    if (i >= 4 || (r && r.status < 500 && r.status !== 429)) throw feil || new Error(`HTTP ${r.status} fra ${new URL(url).hostname}`);
    await vent(2000 * 2 ** i);
  }
}

const smaord = new Set(['og', 'i', 'på']);
const navn = s => (s || '').split(/\s+-\s+/)[0].trim().toLowerCase().split(/\s+/).map(o => smaord.has(o) ? o : o.replace(/(^|-)\p{L}/gu, x => x.toUpperCase())).join(' ');
const TROMS = new Set('Tromsø,Harstad,Kvæfjord,Tjeldsund,Ibestad,Gratangen,Lavangen,Bardu,Salangen,Målselv,Sørreisa,Dyrøy,Senja,Balsfjord,Karlsøy,Lyngen,Storfjord,Kåfjord,Skjervøy,Nordreisa,Kvænangen'.split(','));
function steder(l) {
  const ut = [], sett = new Set();
  for (const x of l) {
    const k = navn(x.k); let f = navn(x.f);
    if (/^troms/i.test(f) || (!f && TROMS.has(k))) f = 'Troms';
    if (!k && !f) continue;
    const n = k + '|' + f; if (!sett.has(n)) { sett.add(n); ut.push({ k, f }); }
  }
  return ut;
}
const frist = s => {
  s = (s || '').trim(); let m;
  if (m = s.match(/^(\d{4}-\d\d-\d\d)/)) return m[1];
  if (m = s.match(/^(\d\d)\.(\d\d)\.(\d{4})/)) return `${m[3]}-${m[2]}-${m[1]}`;
  return s.slice(0, 30);
};
const ren = s => (s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const http = s => /^https?:\/\//i.test(s || '') ? s : '';
const jnId = u => (/jobbnorge\.no/i.test(u || '') && u.match(/(\d{5,7})(?!.*\d{5,7})/)?.[1]) || '';

// Årslønn slik annonsen selv oppgir den, bare når tallet står ved ordet lønn eller kr.
function lonn(t) {
  for (const m of t.matchAll(/(?<![\d.,])(1[ .]\d{3}|[4-9]\d{2})[ .](\d{3})(?![\d]|[ .]\d{3})(?:(?:\s*,-)?(?:\s*kr(?:oner)?\.?)?\s*(?:-|–|til(?: kr\.?)?|og)\s*(?:kr\.?\s*)?(1[ .]\d{3}|[4-9]\d{2})[ .](\d{3})(?!\d|[ .]\d{3}))?/gi)) {
    if (!/lønn|løn|kr\b|årsl/i.test(t.slice(Math.max(0, m.index - 90), m.index + m[0].length + 25))) continue;
    const f = (a, b) => (a + ' ' + b).replace(/\./g, ' ');
    return f(m[1], m[2]) + (m[3] ? '–' + f(m[3], m[4]) : '');
  }
  return '';
}

// Kontaktpersoner og annonsetekst lagres bevisst ikke; bare gjenkjente kompetanseord.
function fraNav(a) {
  const c = a.ad_content || a.json; if (!c) return null;
  const y = (c.occupationCategories || []).map(o => o.level2 || o.level1).filter(Boolean).join(', ');
  const t = ren(c.title), sok = http(c.applicationUrl) || http(c.sourceurl);
  const kt = finnKomp(t + ' | ' + ren(c.jobtitle) + ' | ' + y);
  return {
    id: 'nav-' + a.uuid, t, a: ren(c.employer?.name), s: steder((c.workLocations || []).map(w => ({ k: w.municipal || w.city, f: w.county }))),
    fr: frist(c.applicationDue), y, typ: c.engagementtype || '', ln: lonn(ren(c.description).replace(/\u00a0/g, ' ')), omf: c.extent || '', pub: dag(new Date(c.published)),
    kl: ['NAV', ...(/webcruiter/i.test(sok) ? ['Webcruiter'] : []), ...(jnId(sok) ? ['Jobbnorge'] : [])], jn: jnId(sok),
    u: http(c.link) || 'https://arbeidsplassen.nav.no/stillinger/stilling/' + a.uuid, sok,
    kt, kb: finnKomp(ren(c.description)).filter(x => !kt.includes(x)), ka: finnKomp(ren(c.employer?.name)),
  };
}
function fraJobbnorge(j) {
  const t = ren(j.title), y = j.jobType?.name ? ren(j.jobType.name).replace(/^UN\d+\s*/, '') : '', kt = finnKomp(t + ' | ' + y);
  return {
    id: 'jn-' + j.id, t, a: ren(j.employer), s: steder((j.locations || []).map(l => ({ k: l.municipality || l.area, f: l.county }))),
    fr: frist(j.deadline), y, typ: j.jobDuration || '', omf: j.jobScope || '', pub: frist(j.publicationDate), kl: ['Jobbnorge'], jn: String(j.id),
    u: http(j.link) || 'https://www.jobbnorge.no/ledige-stillinger/stilling/' + j.id, sok: '',
    kt, kb: finnKomp(ren(j.summary)).filter(x => !kt.includes(x)), ka: finnKomp(ren(j.employer) + ' | ' + ren(j.department)),
  };
}

async function navFeed(siden) {
  const token = process.env.NAV_TOKEN || (await (await hent(NAV + '/api/publicToken')).text()).trim().split(/\s+/).pop();
  const auth = { Authorization: 'Bearer ' + token, Accept: 'application/json' };
  const siste = new Map(); let url = NAV + '/api/v1/feed', h = { ...auth, 'If-Modified-Since': new Date(siden).toUTCString() };
  for (let i = 0; url && i < 500; i++) {
    const r = await hent(url, h); if (r.status === 304) break;
    if (r.status !== 200) throw new Error('HTTP ' + r.status + ' fra strømmen');
    const side = await r.json(); h = auth;
    for (const x of side.items || []) siste.set(x._feed_entry.uuid, x);
    url = side.next_id ? new URL(side.next_url, NAV).href : null;
  }
  const inaktive = [], ko = [], annonser = [];
  for (const [id, x] of siste) {
    if (x._feed_entry.status !== 'ACTIVE') inaktive.push('nav-' + id);
    else ko.push(x);
  }
  const antall = ko.length; let bom = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let x; x = ko.pop();) {
      let r; try { r = await hent(new URL(x.url, NAV).href, auth); } catch (e) { if (++bom > Math.max(5, antall * .02)) throw e; continue; }
      if (r.status !== 200) continue;
      const a = await r.json();
      if (a.status && a.status !== 'ACTIVE') { inaktive.push('nav-' + a.uuid); continue; }
      const s = fraNav(a); if (s) annonser.push(s);
    }
  }));
  return { annonser, inaktive };
}

// ---- Kjøring ----
await mkdir(DATA, { recursive: true }); await mkdir(ROT + '/data', { recursive: true });
const forste = { start: pluss(idag, -1), navSiden: null, varslet: pluss(rapportdag, -1) };
const tilstand = { ...forste, ...await lesJson(TILSTAND, {}) };
const gammel = await lesJson(DATA + '/index.json', {});
const dager = new Map();
for (const f of await readdir(DATA)) if (/^\d{4}-\d\d-\d\d\.json$/.test(f)) dager.set(f.slice(0, 10), await lesJson(`${DATA}/${f}`, []));
const KATALOGVERSJON = 4; // økes når katalogen endres, slik at alle aktive stillinger hentes på nytt
const AKTIVE = DATA + '/aktive', BAKOVER = 40;
await mkdir(AKTIVE, { recursive: true });
const forsteFull = tilstand.katalog !== KATALOGVERSJON;
const aktive = new Map(); let indeksDeler = gammel.deler || [];
if (!forsteFull) for (const f of await readdir(AKTIVE)) for (const s of await lesJson(`${AKTIVE}/${f}`, [])) aktive.set(s.id, s);
const kilder = { NAV: { ...gammel.kilder?.NAV }, Jobbnorge: { ...gammel.kilder?.Jobbnorge } };
const alle = () => [...dager.values()].flat();
const fjern = test => { for (const [d, l] of dager) dager.set(d, l.filter(s => !test(s))); };
const nokkel = s => [s.t, s.a, s.s[0]?.k].join('|').toLowerCase().replace(/[^\p{L}\d|]/gu, '');

function leggTil(s) {
  const finnes = alle().find(x => x.id === s.id) || (s.jn && alle().find(x => x.jn === s.jn)) || alle().find(x => nokkel(x) === nokkel(s));
  if (finnes) {
    const kl = [...new Set([...finnes.kl, ...s.kl])];
    // NAV-posten har annonsetekst og yrkeskode og beholdes som hovedpost.
    if (s.id === finnes.id || (s.id.startsWith('nav-') && finnes.id.startsWith('jn-'))) Object.assign(finnes, s, { sen: finnes.sen });
    finnes.kl = kl; return;
  }
  if (s.pub < tilstand.start || s.pub < pluss(rapportdag, -ETTERSLEP)) return;
  let d = rapportdag;
  if (!tilstand.navSiden && s.pub < rapportdag) d = s.pub;      // aller første kjøring
  else if (s.pub > rapportdag && s.pub <= idag) d = s.pub;      // etter midnatt
  if (s.pub < d) s.sen = 1;
  if (!dager.has(d)) dager.set(d, []);
  dager.get(d).push(s);
}

const feil = [];
let navOk = false;
try {
  const siden = tilstand.navSiden ? Date.parse(tilstand.navSiden) - 6e5 : Date.parse(tilstand.start + 'T00:00:00Z') - 72e5;
  // Første gang hentes alle aktive stillinger som er publisert eller endret de siste ukene.
  const fra = forsteFull ? Math.min(siden, na.getTime() - BAKOVER * 864e5) : siden;
  const { annonser, inaktive } = await navFeed(fra);
  const ut = new Set(inaktive); fjern(s => ut.has(s.id)); for (const id of ut) aktive.delete(id);
  for (const s of annonser) aktive.set(s.id, { ...s, dg: aktive.get(s.id)?.dg });
  annonser.forEach(leggTil); navOk = true;
  kilder.NAV = { ok: true, sist: na.toISOString(), antall: annonser.length };
} catch (e) { feil.push('NAV: ' + e.message); kilder.NAV = { ...kilder.NAV, ok: false, feil: e.message }; }
try {
  const jobs = (await (await hent(JN, { Accept: 'application/json' })).json()).jobs;
  if (!Array.isArray(jobs) || !jobs.length) throw new Error('tomt eller ukjent svar');
  const paa = new Set(jobs.map(j => 'jn-' + j.id)); fjern(s => s.id.startsWith('jn-') && !paa.has(s.id));
  const jn = jobs.map(fraJobbnorge); jn.forEach(leggTil);
  for (const id of aktive.keys()) if (id.startsWith('jn-')) aktive.delete(id);
  const kjent = new Set([...aktive.values()].map(s => s.jn).filter(Boolean));
  for (const s of jn) if (!kjent.has(s.jn)) aktive.set(s.id, s);
  kilder.Jobbnorge = { ok: true, sist: na.toISOString(), antall: jobs.length };
} catch (e) { feil.push('Jobbnorge: ' + e.message); kilder.Jobbnorge = { ...kilder.Jobbnorge, ok: false, feil: e.message }; }
if (navOk) { tilstand.navSiden = na.toISOString(); tilstand.katalog = KATALOGVERSJON; }
if (!dager.has(rapportdag)) dager.set(rapportdag, []);

// Skriv aktive stillinger per fylke. Fast rekkefølge gir små endringer fra gang til gang.
if (navOk || !forsteFull) {
  const dagFor = new Map(); for (const [d, l] of dager) for (const s of l) { dagFor.set(s.id, d); if (s.jn) dagFor.set('j' + s.jn, d); }
  const sett = new Set(), deler = new Map();
  for (const s of [...aktive.values()].sort((a, b) => (a.id < b.id ? 1 : -1))) {   // nav- før jn-
    if (/^\d{4}-/.test(s.fr) && s.fr < idag) continue;
    const n = nokkel(s); if (sett.has(n)) continue; sett.add(n);
    const v = veierFor(s), dg = dagFor.get(s.id) || dagFor.get('j' + s.jn) || s.dg || s.pub, fy = new Set(s.s.map(x => x.f));
    const { sen, v: _, ...rest } = s, del = fy.size === 1 && [...fy][0] ? [...fy][0] : 'flere';
    const fil = del.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a').replace(/[^a-z]+/g, '-');
    if (!deler.has(fil)) deler.set(fil, []); deler.get(fil).push({ ...rest, dg, ...(v.length ? { v } : {}) });
  }
  for (const f of await readdir(AKTIVE)) if (!deler.has(f.slice(0, -5))) await unlink(`${AKTIVE}/${f}`);
  for (const [f, l] of deler) await writeFile(`${AKTIVE}/${f}.json`, '[\n' + l.map(s => JSON.stringify(s)).join(',\n') + '\n]\n');
  indeksDeler = [...deler].map(([f, l]) => [f, l.length]);
  await unlink(DATA + '/karriere.json').catch(() => {});
}
const HJEM = process.env.FYLKE || ''; // valgfri variabel; uten den er varselet nøytralt
const iHjem = s => !!HJEM && s.s.some(x => x.f === HJEM);
const eldst = pluss(idag, -DAGER), oversikt = [];
for (const [d, l] of [...dager].sort((a, b) => b[0].localeCompare(a[0]))) {
  if (d < eldst) { await unlink(`${DATA}/${d}.json`).catch(() => {}); continue; }
  l.sort((a, b) => a.t.localeCompare(b.t, 'nb'));
  await writeFile(`${DATA}/${d}.json`, '[\n' + l.map(s => JSON.stringify(s)).join(',\n') + '\n]\n');
  oversikt.push({ dag: d, antall: l.length });
}
await writeFile(DATA + '/index.json', JSON.stringify({ oppdatert: na.toISOString(), kilder, dager: oversikt, deler: indeksDeler }, null, 1) + '\n');

// ---- Kveldsvarsel ----
const varselDag = time >= 23 || time < 5 ? rapportdag : pluss(idag, -1);
let varsle = tilstand.varslet < varselDag;
if (varsle) {
  const l = dager.get(varselDag) || [], hjemme = l.filter(iHjem);
  // Annonsetekst er fremmed innhold: nøytraliser omtaler, lenker og HTML.
  const md = s => String(s).replace(/[\[\]<>`*_|\\]/g, ' ').replace(/@/g, '@\u200b').replace(/#(?=\d)/g, '#\u200b').replace(/\s+/g, ' ').trim();
  const lenke = s => s.u.replace(/[()\s<>]/g, encodeURIComponent);
  const sted = s => s.s.map(x => x.k || x.f).slice(0, 3).join(', ') || 'Sted ikke oppgitt';
  const linje = s => `- **${md(sted(s))}**: [${md(s.t)}](${lenke(s)}), ${md(s.a)}. Frist: ${md(s.fr || 'ikke oppgitt')}${s.ln ? `. Lønn: ${s.ln} kr` : ''}`;
  const profil = (process.env.PROFIL || '').split(',').map(x => x.trim()).filter(x => KOMP[x]);
  const side = process.env.SIDE || '';
  const vist = new Date(varselDag + 'T12:00:00Z').toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  let b = `${l.length} nye stillinger i hele landet${HJEM ? `, ${hjemme.length} i ${HJEM}` : ''}.\n`;
  if (side) b += `\n[Åpne Jobbvakt](${side})\n`;
  if (profil.length) {
    const r = l.map(s => ({ s, v: vurder(s, profil) })).filter(x => x.v.niva >= 3).sort((x, y) => (iHjem(y.s) - iHjem(x.s)) || y.v.sum - x.v.sum).slice(0, 15);
    b += `\n### Aktuelle for deg\n${r.length ? r.map(x => linje(x.s) + ` (${NIVA[x.v.niva].toLowerCase()})`).join('\n') : 'Ingen gode treff i dag.'}\n`;
  }
  const pr = {}; for (const s of l) for (const f of new Set(s.s.map(x => x.f).filter(Boolean))) pr[f] = (pr[f] || 0) + 1;
  if (HJEM) b += `\n### ${HJEM}\n${hjemme.length ? hjemme.sort((x, y) => sted(x).localeCompare(sted(y), 'nb')).slice(0, 80).map(linje).join('\n') : 'Ingen nye.'}\n`;
  b += `\n### Per fylke\n${Object.entries(pr).sort((x, y) => y[1] - x[1]).map(([f, n]) => `${md(f)}: ${n}`).join(' · ')}\n`;
  if (feil.length) b += `\n**Merk:** ${feil.map(md).join('; ')}. Oversikten kan være ufullstendig.\n`;
  b += '\nFINN inngår ikke, fordi FINN ikke tillater automatisk innhenting.\n';
  await writeFile(ROT + '/rapport.md', b);
  await writeFile(ROT + '/rapport-tittel.txt', `${vist}: ${HJEM ? `${hjemme.length} nye i ${HJEM}, ` : ''}${l.length} nye stillinger i hele landet`);
  tilstand.varslet = varselDag;
}
await writeFile(TILSTAND, JSON.stringify(tilstand, null, 1) + '\n');
if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `varsle=${varsle}\n`);
console.log({ rapportdag, varsle, varselDag, feil, oversikt: oversikt.slice(0, 3) });
if (feil.length === 2) process.exitCode = 1;
