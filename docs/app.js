import { KATALOG, KOMP, profilFraCv, vurder } from './match.js';
import { LEDER, LP, VEIER, FAGFELT, gjettFelt, harKrav, kravNavn, finnLeder } from './veier.js';
const $ = id => document.getElementById(id);
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const url = s => /^https?:\/\//i.test(s || '') ? e(s) : '#';
const les = (k, std) => { try { return JSON.parse(localStorage.getItem('jobbvakt.' + k)) ?? std; } catch { return std; } };
const lagre = (k, v) => { try { localStorage.setItem('jobbvakt.' + k, JSON.stringify(v)); } catch { /* privat modus */ } };

const FANER = [['jobber', 'Jobber'], ['karriere', 'Karriere'], ['lagret', 'Lagret'], ['meg', 'Meg']];
// Fylkene lagt i et rutenett som ligner Norgeskartet: [navn, rad, kolonne, bredde]
const KART = [['Troms', 1, 3], ['Finnmark', 1, 4], ['Nordland', 2, 3], ['Møre og Romsdal', 3, 1], ['Trøndelag', 3, 2, 2], ['Vestland', 4, 1, 2], ['Innlandet', 4, 3, 2], ['Rogaland', 5, 1], ['Buskerud', 5, 2], ['Oslo', 5, 3], ['Akershus', 5, 4], ['Agder', 6, 1], ['Telemark', 6, 2], ['Vestfold', 6, 3], ['Østfold', 6, 4]];
let profil = les('profil', []).filter(x => KOMP[x]), ord = les('ord', []), leder = les('leder', []).filter(x => LP[x]), plan = les('plan', null), gjort = les('gjort', []);
let hjem = les('hjem', ''), felt = les('felt', '');
let stjerner = les('stjerner', {}), skjult = new Set(les('skjult', []));
let indeks = { dager: [], kilder: {} }, stillinger = [], karriere = [], valgtDag = '', omr = hjem ? 'hjem' : 'landet', fylke = '', kommune = '', fane = 'jobber', lasterNr = 0;
const minne = new Map(), vist = { best: 30, kanskje: 30, andre: 30 }, apen = new Set();

const lokal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dato = (s, o = { day: 'numeric', month: 'long' }) => new Date(s + 'T12:00:00').toLocaleDateString('nb-NO', o);
const erDato = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
const igjen = s => Math.round((new Date(s + 'T12:00:00') - new Date(lokal(new Date()) + 'T12:00:00')) / 864e5);
const iHjem = s => !!hjem && s.s.some(x => x.f === hjem);
const mittFelt = () => felt || gjettFelt(profil);
const fylkerI = s => [...new Set(s.s.map(x => x.f).filter(Boolean))];
const harProfil = () => profil.length + ord.length > 0;
const alleKjente = () => [...stillinger, ...karriere, ...Object.values(stjerner)];

async function hentDag(d) {
  if (!minne.has(d)) { const r = await fetch(`data/${d}.json`, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); minne.set(d, await r.json()); }
  return minne.get(d);
}
async function velgDag(d) {
  const nr = ++lasterNr; valgtDag = d; nullVist();
  try {
    const l = (await Promise.all((d === 'uke' ? indeks.dager.slice(0, 7).map(x => x.dag) : d ? [d] : []).map(hentDag))).flat();
    if (nr === lasterNr) stillinger = l;
  } catch { if (nr === lasterNr) { stillinger = []; melding('Klarte ikke å laste stillingene. Sjekk nettforbindelsen og last siden på nytt.'); } }
  if (nr === lasterNr) tegn();
}
const nullVist = () => { vist.best = vist.kanskje = vist.andre = 30; };
const melding = t => { $('merknad').textContent = t; $('merknad').hidden = !t; };

function tegnTopp() {
  const tr = stillinger.filter(iHjem), t = {};
  for (const s of tr) for (const k of new Set(s.s.filter(x => x.f === hjem).map(x => x.k || 'Hele fylket'))) t[k] = (t[k] || 0) + 1;
  const topp = Object.entries(t).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'nb')).slice(0, 3);
  const nar = valgtDag === 'uke' ? 'siste 7 dager' : valgtDag ? dato(valgtDag) : '';
  $('skilt').hidden = fane !== 'jobber' || !indeks.dager.length || !hjem;
  $('tittel').textContent = fane === 'karriere' ? 'Veien til lederrollen' : fane === 'lagret' ? 'Lagret' : fane === 'meg' ? 'Min profil' : !indeks.dager.length ? 'Klar for første innhenting' : hjem ? `${tr.length || 'Ingen'} ${tr.length === 1 ? 'ny' : 'nye'} i ${hjem}` : `${stillinger.length} nye stillinger`;
  $('status').textContent = fane === 'karriere' ? 'Hva du har, hva som mangler og hvor du kan søke.' : fane === 'lagret' ? 'Stillinger du vil komme tilbake til.' : fane === 'meg' ? 'Grunnlaget for treffene og rådene.' : indeks.dager.length ? `${nar[0].toUpperCase() + nar.slice(1)}. Oppdatert ${new Date(indeks.oppdatert).toLocaleString('nb-NO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : 'Stillingene kommer når den daglige jobben har kjørt.';
  $('skilt').innerHTML = topp.map(([k, n]) => `<button data-kommune="${e(k)}"><b>${n}</b>${e(k)}</button>`).join('') + `<button data-omr="landet"><b>${stillinger.length}</b>Hele landet</button>`;
  $('skilt').style.gridTemplateColumns = `repeat(${topp.length + 1},1fr)`;
}
function fristTekst(s) {
  if (!erDato(s.fr)) return e(s.fr || 'Frist ikke oppgitt');
  const d = igjen(s.fr); return d < 0 ? '<span class="snart">Fristen er ute</span>' : d === 0 ? '<span class="snart">Frist i dag</span>' : d <= 7 ? `<span class="snart">${d} ${d === 1 ? 'dag' : 'dager'} igjen</span>` : `Frist ${e(dato(s.fr, { day: 'numeric', month: 'short' }))}`;
}
function kort(s) {
  const v = s.v?.treff ? s.v : vurder(s, profil, ord), st = [...s.s].sort((a, b) => (b.f === hjem) - (a.f === hjem)), f = st[0], fler = st.length - 1;
  return `<details class="jobb n${v.niva}" data-id="${e(s.id)}"${apen.has(s.id) ? ' open' : ''}><summary><div><span class="sted"><span class="sk${hjem && f?.f === hjem ? '' : ' u'}">${e(f ? f.k || f.f : 'Sted ikke oppgitt')}${fler ? ` +${fler}` : ''}</span><span>${fristTekst(s)}</span>${s.ln ? `<span>${e(s.ln)} kr</span>` : ''}</span><span class="tt">${e(s.t)}</span><span class="liten dim">${e(s.a)}</span></div></summary>
<div class="mer">${v.treff.length ? `<p><b>Passer fordi:</b> ${e(v.treff.slice(0, 5).join(', ').toLowerCase())}</p>` : ''}${harProfil() && v.merknad ? `<p><b>Obs:</b> ${e(v.merknad)}</p>` : ''}
<p class="liten dim">${e([st.map(x => [x.k, x.f !== x.k ? x.f : ''].filter(Boolean).join(', ')).slice(0, 4).join('; '), s.typ, s.omf, erDato(s.fr) ? 'frist ' + dato(s.fr) : '', 'fra ' + s.kl.join(' og '), s.sen ? 'publisert ' + dato(s.pub) : ''].filter(Boolean).join(' · '))}</p>
<div class="hand"><a class="f" href="${url(s.u)}" target="_blank" rel="noopener">Les annonsen</a>${s.sok ? `<a href="${url(s.sok)}" target="_blank" rel="noopener">Søk</a>` : ''}<button data-stjerne="${e(s.id)}" aria-pressed="${!!stjerner[s.id]}">${stjerner[s.id] ? 'Lagret' : 'Lagre'}</button><button data-skjul="${e(s.id)}">${skjult.has(s.id) ? 'Vis igjen' : 'Skjul'}</button></div></div></details>`;
}
function tegn() {
  tegnTopp();
  $('nav').innerHTML = FANER.map(([id, n]) => `<button data-fane="${id}"${fane === id ? ' aria-current="page"' : ''}>${n}</button>`).join('');
  for (const [id] of FANER) $('v-' + id).hidden = fane !== id;
  ({ jobber: tegnJobber, karriere: tegnKarriere, lagret: tegnLagret, meg: tegnMeg })[fane]();
}
function tegnLagret() {
  const l = Object.values(stjerner).sort((a, b) => (erDato(a.fr) ? a.fr : '9').localeCompare(erDato(b.fr) ? b.fr : '9'));
  $('lagretliste').innerHTML = l.map(s => kort({ ...s, v: null })).join('') || '<p>Åpne en stilling og trykk «Lagre», så ligger den her, sortert etter frist.</p>';
}
function tegnJobber() {
  document.querySelectorAll('.seg [data-omr]').forEach(b => b.setAttribute('aria-pressed', b.dataset.omr === omr));
  $('dag').innerHTML = indeks.dager.slice(0, 14).map(x => `<option value="${e(x.dag)}">${x.dag === lokal(new Date()) ? 'I dag' : e(dato(x.dag, { weekday: 'short', day: 'numeric', month: 'short' }))}</option>`).join('') + (indeks.dager.length > 1 ? '<option value="uke">Siste 7 dager</option>' : ''); $('dag').value = valgtDag; $('dag').hidden = !indeks.dager.length;
  $('cvtips').hidden = harProfil(); $('fylketips').hidden = !!hjem || !indeks.dager.length; $('hjem1').innerHTML = fylkevalg();
  $('hjemknapp').textContent = hjem || 'Mitt fylke'; document.querySelector('.seg').hidden = !hjem;
  let l = omr === 'hjem' ? stillinger.filter(iHjem) : stillinger;
  const f = {}; for (const s of stillinger) for (const x of fylkerI(s)) f[x] = (f[x] || 0) + 1;
  const maks = Math.max(1, ...Object.values(f));
  $('kart').hidden = omr !== 'landet' || !stillinger.length;
  $('kart').innerHTML = KART.map(([n, r, k, b = 1]) => `<button data-fylke="${n}" class="${n === hjem ? 'hj' : ''}" aria-pressed="${n === fylke}" style="grid-area:${r}/${k}/auto/span ${b};--p:${Math.round((f[n] || 0) / maks * 55)}%"><b>${f[n] || 0}</b>${n}</button>`).join('');
  const q = $('sok').value.trim().toLowerCase().split(/\s+/).filter(Boolean), kilde = $('kilde').value;
  l = l.map(s => ({ ...s, v: vurder(s, profil, ord) }));
  if (omr === 'landet' && fylke) l = l.filter(s => fylkerI(s).includes(fylke));
  if (omr === 'hjem' && kommune) l = l.filter(s => s.s.some(x => x.f === hjem && (x.k || 'Hele fylket') === kommune));
  if (kilde) l = l.filter(s => s.kl.includes(kilde));
  if ($('fast').checked) l = l.filter(s => /^fast/i.test(s.typ));
  if (q.length) l = l.filter(s => { const t = [s.t, s.a, s.y, ...s.s.flatMap(x => [x.k, x.f])].join(' ').toLowerCase(); return q.every(o => t.includes(o)); });
  if (!$('skjulte').checked) l = l.filter(s => !skjult.has(s.id));
  const aktive = [kilde, $('fast').checked, q.length, $('skjulte').checked].filter(Boolean).length; $('filterknapp').textContent = aktive ? `Filter (${aktive})` : 'Filter';
  const sn = s => { const x = s.s.find(x => x.f === hjem) || s.s[0] || {}; return x.k || x.f || 'Å'; }, fr = s => erDato(s.fr) ? s.fr : '9999', so = $('sort').value;
  l.sort((a, b) => (so === 'treff' ? b.v.sum - a.v.sum || iHjem(b) - iHjem(a) : so === 'frist' ? fr(a).localeCompare(fr(b)) : 0) || sn(a).localeCompare(sn(b), 'nb') || a.t.localeCompare(b.t, 'nb'));
  const filt = omr === 'hjem' ? kommune : fylke;
  $('antall').hidden = !filt; $('antall').innerHTML = filt ? `${l.length} i ${e(filt)} <button class="kn" data-nullstill>Vis alle steder</button>` : '';
  const g = harProfil() ? [['best', 'Passer godt', l.filter(s => s.v.niva >= 2), true], ['kanskje', 'Kan passe', l.filter(s => s.v.niva === 1), true], ['andre', 'Andre stillinger', l.filter(s => !s.v.niva), false]] : [['andre', 'Alle stillinger', l, true]];
  const forrige = Object.fromEntries([...$('liste').querySelectorAll('.gruppe')].map(d => [d.dataset.g, d.open]));
  const treff = g.slice(0, 2).some(x => x[2].length);
  $('liste').innerHTML = !l.length ? `<p>${!indeks.dager.length ? 'Ingen innhenting har kjørt ennå. Start «Daglig jobbsøk» under Actions i GitHub.' : 'Ingen stillinger med disse valgene.'}</p>`
    : (harProfil() && !treff ? '<p>Ingen klare treff her i denne perioden. Se hele landet eller Karriere.</p>' : '') + g.filter(x => x[2].length).map(([id, n, x, ap]) => `<details class="gruppe" data-g="${id}"${(forrige[id] ?? (ap || !treff)) ? ' open' : ''}><summary>${n} <span class="tall">${x.length}</span></summary><div>${x.slice(0, vist[id]).map(kort).join('')}${x.length > vist[id] ? `<button class="kn" data-flere="${id}">Vis flere</button>` : ''}</div></details>`).join('');
}
// ---- Karriere ----
function tegnKarriere() {
  const apne = new Set([...$('veier').querySelectorAll('details[open]')].map(d => d.dataset.vei));
  const har = v => v.krav.filter(k => harKrav(k, profil, leder)).length;
  const mine = VEIER.filter(v => (v.fg || 'helse') === mittFelt());
  const ann = v => karriere.filter(s => (s.v || []).includes(v.id) && !(erDato(s.fr) && igjen(s.fr) < 0)).sort((a, b) => iHjem(b) - iHjem(a) || (erDato(a.fr) ? a.fr : '9').localeCompare(erDato(b.fr) ? b.fr : '9'));
  const n = gr => new Set(mine.filter(v => gr.includes(v.gr)).flatMap(v => ann(v).map(s => s.id))).size;
  $('leir').innerHTML = [['Nå', 'Bygg erfaring', `${leder.length} av ${LEDER.length} klosser`], ['1–2 år', 'Første lederjobb', mittFelt() ? `${n(['neste', 'side'])} ledige nå` : ''], ['3–5 år', 'Større lederansvar', mittFelt() ? `${n(['sikte'])} ledige nå` : '']].map(([a, b, c]) => `<div>${a}<b>${b}</b>${c}</div>`).join('');
  $('plan').innerHTML = !plan ? '' : `${plan.raad ? `<div class="boks"><h2>${e(plan.raad.t)}</h2>${plan.raad.x.map(x => `<p>${e(x)}</p>`).join('')}</div>` : ''}
${plan.topp?.length ? `<h2 style="margin-top:20px">Søk på disse først</h2>${plan.topp.map(x => { const ute = erDato(x.fr) && igjen(x.fr) < 0, nar = x.fylke && x.fylke === hjem; return `<details class="jobb"${ute ? ' style="opacity:.6"' : ''}><summary><div><span class="sted"><span class="sk${nar ? '' : ' u'}">${e(x.k)}</span><span>${fristTekst(x)}</span>${x.ln ? `<span>${e(x.ln)} kr</span>` : ''}</span><span class="tt">${e(x.t)}</span><span class="liten dim">${e(x.a)}</span></div></summary><div class="mer"><p><b>Hvorfor:</b> ${e(x.hvorfor)}</p><p><b>Avklar:</b> ${e(x.sjekk)}</p><div class="hand"><a class="f" href="${url(x.u)}" target="_blank" rel="noopener">Les annonsen</a></div></div></details>`; }).join('')}` : ''}
${plan.steg?.length ? `<h2 style="margin:20px 0 8px">Planen din</h2><ul class="steg">${plan.steg.map((x, i) => `<li><label><input type="checkbox" id="steg${i}" data-steg="${i}"${gjort.includes(i) ? ' checked' : ''}><span><b>${e(x.nar)}</b>${e(x.gjor)}</span></label></li>`).join('')}</ul>` : ''}`;
  $('klosser').innerHTML = LEDER.map(l => `<button data-klosse="${l.id}" aria-pressed="${leder.includes(l.id)}">${e(l.n)}</button>`).join('');
  const m = ['vakt', 'prosjekt', 'personal', 'turnus', 'okonomi', 'lederutd', 'opplaring', 'hms', 'fagansvar', 'styre', 'militar'].filter(x => !leder.includes(x)).slice(0, 2);
  $('nesteklosse').hidden = !m.length; $('nesteklosse').innerHTML = `<h3>Bygg dette nå</h3>${m.map(x => `<p><b>${e(LP[x].n)}:</b> ${e(LP[x].tips)}</p>`).join('')}`;
  $('veier').innerHTML = `<label><b>Fagfelt</b><select id="feltkarriere">${feltvalg()}</select></label>${harProfil() ? '' : '<p>Last opp CV-en under Meg, så vises det hva du allerede dekker.</p>'}` + [['neste', 'Realistiske neste steg'], ['side', 'Mer utradisjonelle veier'], ['sikte', 'På lengre sikt']].filter(([gr]) => mine.some(v => v.gr === gr)).map(([gr, t]) => `<h2 style="margin:12px 0 10px">${t}</h2>` + mine.filter(v => v.gr === gr).sort((a, b) => har(b) / b.krav.length - har(a) / a.krav.length).map(v => {
    const a = ann(v); return `<details class="vei" data-vei="${v.id}"${apne.has(v.id) ? ' open' : ''}><summary><span class="tt">${e(v.n)}</span><span class="liten"><b>${a.length}</b> ${a.length === 1 ? 'ledig' : 'ledige'}</span><span class="mal" role="img" aria-label="Du dekker ${har(v)} av ${v.krav.length}">${v.krav.map((_, i) => `<i class="${i < har(v) ? 'j' : ''}"></i>`).join('')}</span></summary>
<div class="mer" style="padding-inline:0"><p>${e(v.hv)}</p><ul>${v.krav.map(k => `<li class="${harKrav(k, profil, leder) ? 'j' : ''}">${e(kravNavn(k))}</li>`).join('')}</ul>${a.length ? `<div style="margin-top:8px">${a.slice(0, 6).map(kort).join('')}</div>${a.length > 6 ? `<p class="dim">og ${a.length - 6} til</p>` : ''}` : '<p class="dim">Ingen aktive annonser akkurat nå.</p>'}</div></details>`; }).join('')).join('');
}
const feltvalg = () => (mittFelt() ? '' : '<option value="">Velg fagfelt</option>') + Object.entries(FAGFELT).map(([id, n]) => `<option value="${id}"${id === mittFelt() ? ' selected' : ''}>${n}</option>`).join('');
const fylkevalg = () => '<option value="">Velg fylke</option>' + KART.map(k => k[0]).sort((a, b) => a.localeCompare(b, 'nb')).map(n => `<option${n === hjem ? ' selected' : ''}>${n}</option>`).join('');
function tegnMeg() {
  $('hjem2').innerHTML = fylkevalg();
  $('feltvalg').innerHTML = feltvalg();
  const p = new Set(profil), g = KATALOG.reduce((o, k) => ((o[k.g] ||= []).push(k), o), {});
  const b = k => `<button data-komp="${k.id}" aria-pressed="${p.has(k.id)}">${e(k.n)}</button>`;
  const apne = new Set([...$('komp').querySelectorAll('details[open]')].map(d => d.dataset.g));
  $('komp').innerHTML = `<div class="brikker">${KATALOG.filter(k => p.has(k.id)).map(b).join('') || '<p class="dim">Ingen valgt ennå.</p>'}</div>` + Object.entries(g).map(([n, l]) => { const r = l.filter(k => !p.has(k.id)); return r.length ? `<details class="under" data-g="${n}"${apne.has(n) ? ' open' : ''}><summary>Legg til: ${n.toLowerCase()}</summary><div class="brikker">${r.map(b).join('')}</div></details>` : ''; }).join('');
  $('ord').innerHTML = ord.map((o, i) => `<button data-ord="${i}" aria-pressed="true" aria-label="Fjern ${e(o)}">${e(o)} ×</button>`).join('');
  const k = indeks.kilder || {}, st = x => !x?.sist && !x?.feil ? 'ikke hentet ennå' : x.ok ? 'hentet ' + new Date(x.sist).toLocaleString('nb-NO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'siste forsøk feilet: ' + x.feil;
  $('kilder').innerHTML = `<p><b>NAV Arbeidsplassen:</b> ${e(st(k.NAV))}.</p><p><b>Jobbnorge:</b> ${e(st(k.Jobbnorge))}.</p><p><b>Webcruiter:</b> bare annonser som deles med NAV. <a href="https://candidate.webcruiter.com" target="_blank" rel="noopener">Åpne Webcruiter</a></p><p><b>FINN:</b> ikke med. FINN krever skriftlig tillatelse for automatisk innhenting. Lag et lagret søk der for varsler. <a href="https://www.finn.no/job/search?published=1" target="_blank" rel="noopener">Åpne FINN</a></p><p class="dim">Treffene er en ordbasert sammenligning, ikke en vurdering av om du er kvalifisert.</p>`;
}

// ---- Lese CV på enheten ----
async function lesPdf(buf) {
  const pdf = await import('./vendor/pdf.js');
  pdf.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdf.worker.js', import.meta.url).href;
  const d = await pdf.getDocument({ data: buf, isEvalSupported: false }).promise; let t = '';
  for (let i = 1; i <= Math.min(d.numPages, 30); i++) t += (await (await d.getPage(i)).getTextContent()).items.map(x => x.str + (x.hasEOL ? '\n' : '')).join('') + '\n';
  return t;
}
async function lesDocx(buf) {
  const v = new DataView(buf), u = new Uint8Array(buf); let p = buf.byteLength - 22;
  while (p >= 0 && v.getUint32(p, true) !== 0x06054b50) p--;
  if (p < 0) throw new Error('ikke en gyldig Word-fil');
  let n = v.getUint16(p + 10, true), c = v.getUint32(p + 16, true), t = '';
  for (; n--;) {
    const met = v.getUint16(c + 10, true), str = v.getUint32(c + 20, true), nl = v.getUint16(c + 28, true), xl = v.getUint16(c + 30, true), kl = v.getUint16(c + 32, true), off = v.getUint32(c + 42, true);
    const nm = new TextDecoder().decode(u.subarray(c + 46, c + 46 + nl)); c += 46 + nl + xl + kl;
    if (!/^word\/(document|header\d*|footer\d*)\.xml$/.test(nm)) continue;
    const s = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), ra = u.subarray(s, s + str);
    const xml = met ? await new Response(new Blob([ra]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(ra);
    t += new DOMParser().parseFromString(xml.replace(/<\/w:p>|<w:br\/>|<w:tab\/>/g, m => ' <w:t> </w:t>' + m).replace(/<w:t> <\/w:t><w:(br|tab)\/>/g, ' '), 'text/html').body.textContent + '\n';
  }
  return t;
}
const cvStatus = t => $('cvstatus').textContent = t;
function brukTekst(t) {
  if (t.replace(/\s/g, '').length < 40) return cvStatus('Fant nesten ingen tekst. Er PDF-en et skannet bilde, lim inn teksten nedenfor i stedet.');
  const f = profilFraCv(t), l = finnLeder(t); if (!f.length) return cvStatus('Fant ingen kjente kompetanser. Velg dem selv nedenfor.');
  profil = f; leder = [...new Set([...leder, ...l])]; lagre('profil', profil); lagre('leder', leder); tegn(); cvStatus(`Fant ${f.length} kompetanser og ${l.length} byggeklosser for ledelse. Se over listen.`);
}
function brukProfil(j) {
  if (!j || !Array.isArray(j.profil)) throw new Error('ukjent profilfil');
  profil = j.profil.filter(x => KOMP[x]); leder = (j.leder || []).filter(x => LP[x]); ord = (j.ord || []).map(String).slice(0, 20); hjem = KART.some(k => k[0] === j.hjem) ? j.hjem : ''; felt = FAGFELT[j.felt] ? j.felt : ''; omr = hjem ? 'hjem' : 'landet'; fylke = kommune = ''; plan = j.plan || null; gjort = [];
  for (const [k, v] of Object.entries({ profil, leder, ord, hjem, felt, plan, gjort })) lagre(k, v);
}
async function brukFil(f) {
  if (!f) return; if (f.size > 15e6) return cvStatus('Filen er for stor (maks 15 MB).');
  cvStatus('Leser filen …');
  try {
    const b = await f.arrayBuffer(), n = f.name.toLowerCase();
    if (n.endsWith('.doc')) return cvStatus('Gamle .doc-filer støttes ikke. Lagre CV-en som .docx eller PDF.');
    if (n.endsWith('.json')) { brukProfil(JSON.parse(new TextDecoder().decode(b))); tegn(); return cvStatus('Karriereprofilen er lastet inn. Åpne Karriere.'); }
    brukTekst(n.endsWith('.pdf') || f.type === 'application/pdf' ? await lesPdf(b) : n.endsWith('.docx') ? await lesDocx(b) : new TextDecoder().decode(b));
  } catch (x) { console.error(x); cvStatus('Klarte ikke å lese filen. Prøv et annet format, eller lim inn teksten.'); }
}

// ---- Hendelser ----
const tilFane = f => { fane = f; tegn(); scrollTo(0, Math.min(scrollY, document.querySelector('header').offsetHeight)); };
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.fane) { if (d.fane !== fane) cvStatus(''); tilFane(d.fane); }
  else if (d.kommune) { kommune = d.kommune; omr = 'hjem'; nullVist(); tegn(); }
  else if (d.omr) { omr = d.omr; fylke = kommune = ''; nullVist(); tegn(); }
  else if (d.fylke) { fylke = fylke === d.fylke ? '' : d.fylke; nullVist(); tegn(); }
  else if ('nullstill' in d) { fylke = kommune = ''; tegn(); }
  else if (d.flere) { vist[d.flere] += 30; tegn(); }
  else if (d.stjerne) { const s = alleKjente().find(x => x.id === d.stjerne); if (stjerner[d.stjerne]) delete stjerner[d.stjerne]; else if (s) stjerner[s.id] = s; lagre('stjerner', stjerner); tegn(); }
  else if (d.skjul) { skjult.has(d.skjul) ? skjult.delete(d.skjul) : skjult.add(d.skjul); lagre('skjult', [...skjult].slice(-2000)); tegn(); }
  else if (d.klosse) { leder = leder.includes(d.klosse) ? leder.filter(x => x !== d.klosse) : [...leder, d.klosse]; lagre('leder', leder); tegn(); }
  else if (d.komp) { profil = profil.includes(d.komp) ? profil.filter(x => x !== d.komp) : [...profil, d.komp]; lagre('profil', profil); tegn(); }
  else if (d.ord) { ord.splice(+d.ord, 1); lagre('ord', ord); tegn(); }
});
document.addEventListener('toggle', ev => { const id = ev.target.dataset?.id; if (id) ev.target.open ? apen.add(id) : apen.delete(id); }, true);
document.addEventListener('change', ev => { const i = ev.target.dataset?.steg; if (i !== undefined) { gjort = ev.target.checked ? [...gjort, +i] : gjort.filter(x => x !== +i); lagre('gjort', gjort); } });
const settHjem = v => { hjem = v; omr = v ? 'hjem' : 'landet'; fylke = kommune = ''; lagre('hjem', hjem); nullVist(); tegn(); };
$('hjem1').onchange = ev => settHjem(ev.target.value); $('hjem2').onchange = ev => settHjem(ev.target.value);
document.addEventListener('change', ev => { if (['feltvalg', 'feltkarriere'].includes(ev.target.id)) { felt = ev.target.value; lagre('felt', felt); tegn(); } });
$('dag').onchange = () => { fylke = kommune = ''; velgDag($('dag').value); };
$('filterknapp').onclick = () => { const h = $('filter').hidden = !$('filter').hidden; $('filterknapp').setAttribute('aria-expanded', !h); };
for (const id of ['sort', 'kilde', 'fast', 'skjulte']) $(id).onchange = () => { nullVist(); lagre('filter', { sort: $('sort').value, fast: $('fast').checked }); tegn(); };
$('sok').oninput = () => { nullVist(); tegn(); };
$('fil').onchange = ev => { brukFil(ev.target.files[0]); ev.target.value = ''; };
$('slipp').ondragover = ev => ev.preventDefault();
$('slipp').ondrop = ev => { ev.preventDefault(); brukFil(ev.dataTransfer.files[0]); };
$('lestekst').onclick = () => { brukTekst($('cvtekst').value); $('cvstatus').scrollIntoView({ block: 'center' }); };
$('ordskjema').onsubmit = ev => { ev.preventDefault(); const o = $('nyord').value.trim(); if (o && !ord.includes(o)) { ord.push(o); lagre('ord', ord); } $('nyord').value = ''; tegn(); };
$('slett').onclick = () => { brukProfil({ profil: [] }); $('cvtekst').value = ''; tegn(); cvStatus('Profilen er slettet fra denne enheten.'); scrollTo(0, 0); };

const fl = les('filter', {}); if (fl.sort) $('sort').value = fl.sort; $('fast').checked = !!fl.fast;
try {
  const r = await fetch('data/index.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); indeks = await r.json();
  const f = Object.entries(indeks.kilder || {}).filter(([, k]) => k.ok === false).map(([n]) => n);
  if (indeks.merknad) melding(indeks.merknad);
  else if (f.length) melding(`Siste innhenting fra ${f.join(' og ')} feilet, så oversikten kan være ufullstendig.`);
  else if (indeks.oppdatert && Date.now() - Date.parse(indeks.oppdatert) > 36 * 36e5) melding('Oversikten er over halvannet døgn gammel. Sjekk «Daglig jobbsøk» under Actions i GitHub.');
  if (indeks.dager.length) karriere = await fetch('data/karriere.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).catch(() => []);
  // Bare i den private forhåndsvisningen ligger en ferdig profil ved siden av siden.
  if (indeks.profilfil && !les('plan', null)) brukProfil(await (await fetch(indeks.profilfil)).json());
} catch { melding('Klarte ikke å laste stillingene. Last siden på nytt.'); }
await velgDag((indeks.dager.find(x => x.antall) || indeks.dager[0])?.dag || '');
