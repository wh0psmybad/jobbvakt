import { KATALOG, KOMP, NIVA, profilFraCv, styrkeFraCv, titlerFraCv, vurder } from './match.js?v=4';
import { LEDER, LP, VEIER, FAGFELT, gjettFelt, harKrav, kravNavn, finnLeder } from './veier.js?v=4';
const $ = id => document.getElementById(id);
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const url = s => /^https?:\/\//i.test(s || '') ? e(s) : '#';
const les = (k, std) => { try { return JSON.parse(localStorage.getItem('jobbvakt.' + k)) ?? std; } catch { return std; } };
const lagre = (k, v) => { try { localStorage.setItem('jobbvakt.' + k, JSON.stringify(v)); } catch { /* privat modus */ } };

const FANER = [['jobber', 'Jobber'], ['karriere', 'Karriere'], ['lagret', 'Lagret'], ['meg', 'Meg']];
// Fylkene lagt i et rutenett som ligner Norgeskartet: [navn, rad, kolonne, bredde]
const KART = [['Troms', 1, 3], ['Finnmark', 1, 4], ['Nordland', 2, 3], ['Møre og Romsdal', 3, 1], ['Trøndelag', 3, 2, 2], ['Vestland', 4, 1, 2], ['Innlandet', 4, 3, 2], ['Rogaland', 5, 1], ['Buskerud', 5, 2], ['Oslo', 5, 3], ['Akershus', 5, 4], ['Agder', 6, 1], ['Telemark', 6, 2], ['Vestfold', 6, 3], ['Østfold', 6, 4]];
const harStart = () => les('profil', []).length || les('ord', []).length ? 'alle' : 'dag';
let profil = les('profil', []).filter(x => KOMP[x]), ord = les('ord', []), leder = les('leder', []).filter(x => LP[x]), plan = les('plan', null), gjort = les('gjort', []);
let hjem = les('hjem', ''), felt = les('felt', '');
let styrke = les('styrke', {}), titler = les('titler', []);
let stjerner = les('stjerner', {}), skjult = new Set(les('skjult', []));
let indeks = { dager: [], kilder: {} }, stillinger = [], karriere = [], valgtDag = harStart(), omr = hjem ? 'hjem' : 'landet', fylke = '', kommune = '', fane = 'jobber', lasterNr = 0, visAndre = false;
const minne = new Map(), vist = { best: 30, kanskje: 30, andre: 30 }, apen = new Set();

const lokal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dato = (s, o = { day: 'numeric', month: 'long' }) => new Date(s + 'T12:00:00').toLocaleDateString('nb-NO', o);
const erDato = s => /^\d{4}-\d\d-\d\d$/.test(s || '');
const igjen = s => Math.round((new Date(s + 'T12:00:00') - new Date(lokal(new Date()) + 'T12:00:00')) / 864e5);
const iHjem = s => !!hjem && s.s.some(x => x.f === hjem);
const mittFelt = () => felt || gjettFelt(profil);
const fylkerI = s => [...new Set(s.s.map(x => x.f).filter(Boolean))];
const harProfil = () => profil.length + ord.length > 0;
let vurdMinne = new Map(), vurdNokkel = '';
function vurd(s) {
  const n = [profil, ord, leder, titler, $('ekstra').checked].join('|'); if (n !== vurdNokkel) { vurdNokkel = n; vurdMinne = new Map(); }
  if (!vurdMinne.has(s.id)) vurdMinne.set(s.id, vurder(s, profil, ord, { leder: leder.length >= 3, personal: leder.includes('personal'), ekstra: $('ekstra').checked, styrke, titler }));
  return vurdMinne.get(s.id);
}
const passer = s => !harProfil() || vurd(s).niva > 0;
const annetYrke = s => harProfil() && /^Etterspør/.test(vurd(s).merknad);
const alleKjente = () => [...stillinger, ...karriere, ...Object.values(stjerner)];

let alt = [], lastet = false;
const slug = f => f.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a').replace(/[^a-z]+/g, '-');
async function hentDel(f) {
  if (!minne.has(f)) { const r = await fetch(`data/aktive/${f}.json?${encodeURIComponent(indeks.oppdatert)}`); if (!r.ok) throw new Error('HTTP ' + r.status); minne.set(f, await r.json()); }
}
// Eget fylke lastes først, resten av landet i bakgrunnen.
async function lastAlt() {
  const deler = (indeks.deler || []).map(x => x[0]), forst = deler.filter(f => f === 'flere' || f === slug(hjem)), nr = ++lasterNr;
  const samle = () => { alt = [...minne.values()].flat().filter(s => !(erDato(s.fr) && igjen(s.fr) < 0)); karriere = alt.filter(s => s.v?.length); velgPeriode(); };
  try {
    if (hjem) { await Promise.all(forst.map(hentDel)); if (nr !== lasterNr) return; samle(); tegn(); }
    await Promise.all(deler.map(hentDel)); if (nr !== lasterNr) return; lastet = true; samle();
  } catch { melding('Klarte ikke å laste alle stillingene. Sjekk nettforbindelsen og last siden på nytt.'); }
  tegn();
}
function velgPeriode() {
  const siste = indeks.dager[0]?.dag || '', uke = indeks.dager[Math.min(6, indeks.dager.length - 1)]?.dag || '';
  stillinger = valgtDag === 'alle' ? alt : alt.filter(s => valgtDag === 'dag' ? s.dg === siste : s.dg >= uke);
}
const nullVist = () => { vist.best = vist.kanskje = vist.andre = 30; };
const melding = t => { $('merknad').textContent = t; $('merknad').hidden = !t; };

function tegnTopp() {
  const siste = indeks.dager[0]?.dag, omradet = stillinger.filter(s => omr !== 'hjem' || iHjem(s)), bra = harProfil() ? omradet.filter(s => vurd(s).niva >= 3) : omradet;
  const nye = bra.filter(s => s.dg === siste).length, haster = bra.filter(s => erDato(s.fr) && igjen(s.fr) <= 7).length, sted = omr === 'hjem' ? ` i ${hjem}` : ' i landet';
  $('skilt').hidden = fane !== 'jobber' || !indeks.dager.length || !omradet.length;
  $('tittel').textContent = fane === 'karriere' ? 'Veien til lederrollen' : fane === 'lagret' ? 'Lagret' : fane === 'meg' ? 'Min profil' : !indeks.dager.length ? 'Klar for første innhenting' : harProfil() ? 'Mest relevant for deg' : `Stillinger${sted}`;
  $('status').textContent = fane === 'karriere' ? 'Hva du har, hva som mangler og hvor du kan søke.' : fane === 'lagret' ? 'Stillinger du vil komme tilbake til.' : fane === 'meg' ? 'Grunnlaget for treffene og rådene.' : indeks.dager.length ? `Oppdatert ${new Date(indeks.oppdatert).toLocaleString('nb-NO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${lastet ? '' : '. Laster flere …'}` : 'Stillingene kommer når den daglige jobben har kjørt.';
  $('skilt').innerHTML = [[bra.length, harProfil() ? 'relevante' + sted : 'stillinger'], [nye, 'nye siste døgn'], [haster, 'frist innen 7 dager']].map(([n, t]) => `<div><b>${n}</b>${e(t)}</div>`).join('');
}
function fristTekst(s) {
  if (!erDato(s.fr)) return e(s.fr || 'Frist ikke oppgitt');
  const d = igjen(s.fr); return d < 0 ? '<span class="snart">Fristen er ute</span>' : d === 0 ? '<span class="snart">Frist i dag</span>' : d <= 7 ? `<span class="snart">${d} ${d === 1 ? 'dag' : 'dager'} igjen</span>` : `Frist ${e(dato(s.fr, { day: 'numeric', month: 'short' }))}`;
}
function kort(s) {
  const v = vurd(s), st = [...s.s].sort((a, b) => (b.f === hjem) - (a.f === hjem)), f = st[0], fler = st.length - 1;
  return `<details class="jobb n${v.niva}" data-id="${e(s.id)}"${apen.has(s.id) ? ' open' : ''}><summary><div><span class="sted"><span class="sk${hjem && f?.f === hjem ? '' : ' u'}">${e(f ? f.k || f.f : 'Sted ikke oppgitt')}${fler ? ` +${fler}` : ''}</span><span>${fristTekst(s)}</span>${s.dg === indeks.dager[0]?.dag ? '<span class="ny">Ny</span>' : ''}</span><span class="tt">${e(s.t)}</span><span class="liten dim">${e(s.a)}${s.ln ? `. <b>${e(s.ln)} kr</b>` : ''}</span>${harProfil() && v.niva ? `<span class="rel"><span class="mal" role="img" aria-label="Relevans ${v.niva} av 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= v.niva ? 'j' : ''}"></i>`).join('')}</span>${NIVA[v.niva]}</span>` : ''}</div></summary>
<div class="mer">${harProfil() && v.hvorfor && v.niva ? `<p><b>Hvorfor:</b> ${e(v.hvorfor)}</p>` : ''}${harProfil() && v.merknad ? `<p><b>Obs:</b> ${e(v.merknad)}</p>` : ''}
<p class="liten dim">${e([st.map(x => [x.k, x.f !== x.k ? x.f : ''].filter(Boolean).join(', ')).slice(0, 4).join('; '), s.typ, s.omf, erDato(s.fr) ? 'frist ' + dato(s.fr) : '', 'fra ' + s.kl.join(' og '), s.pub ? 'publisert ' + dato(s.pub) : ''].filter(Boolean).join(' · '))}</p>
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
  $('lagretliste').innerHTML = l.map(s => kort(s)).join('') || '<p>Åpne en stilling og trykk «Lagre», så ligger den her, sortert etter frist.</p>';
}
function tegnJobber() {
  document.querySelectorAll('.seg [data-omr]').forEach(b => b.setAttribute('aria-pressed', b.dataset.omr === omr));
  $('dag').innerHTML = [['alle', 'Alle aktive'], ['dag', 'Nye siste døgn'], ['uke', 'Nye siste 7 dager']].map(([v, n]) => `<option value="${v}">${n}</option>`).join(''); $('dag').value = valgtDag; $('dag').hidden = !indeks.dager.length;
  $('cvtips').hidden = harProfil(); $('fylketips').hidden = !!hjem || !indeks.dager.length; $('hjem1').innerHTML = fylkevalg();
  $('hjemknapp').textContent = hjem || 'Mitt fylke'; document.querySelector('.seg').hidden = !hjem;
  let l = omr === 'hjem' ? stillinger.filter(iHjem) : stillinger;
  const f = {}; for (const s of stillinger) if (!harProfil() || vurd(s).niva >= 3) for (const x of fylkerI(s)) f[x] = (f[x] || 0) + 1;
  const maks = Math.max(1, ...Object.values(f));
  $('kart').hidden = omr !== 'landet' || !stillinger.length;
  $('kart').innerHTML = KART.map(([n, r, k, b = 1]) => `<button data-fylke="${n}" class="${n === hjem ? 'hj' : ''}" aria-pressed="${n === fylke}" style="grid-area:${r}/${k}/auto/span ${b};--p:${Math.round((f[n] || 0) / maks * 55)}%"><b>${f[n] || 0}</b>${n}</button>`).join('');
  const q = $('sok').value.trim().toLowerCase().split(/\s+/).filter(Boolean), kilde = $('kilde').value;
  if (omr === 'landet' && fylke) l = l.filter(s => fylkerI(s).includes(fylke));
  if (omr === 'hjem' && kommune) l = l.filter(s => s.s.some(x => x.f === hjem && (x.k || 'Hele fylket') === kommune));
  if (kilde) l = l.filter(s => s.kl.includes(kilde));
  if ($('fast').checked) l = l.filter(s => /^fast/i.test(s.typ));
  if (q.length) l = l.filter(s => { const t = [s.t, s.a, s.y, ...s.s.flatMap(x => [x.k, x.f])].join(' ').toLowerCase(); return q.every(o => t.includes(o)); });
  if (!$('skjulte').checked) l = l.filter(s => !skjult.has(s.id));
  const aktive = [kilde, $('ekstra').checked, $('fast').checked, q.length, $('skjulte').checked].filter(Boolean).length; $('filterknapp').textContent = aktive ? `Filter (${aktive})` : 'Filter';
  const sn = s => { const x = s.s.find(x => x.f === hjem) || s.s[0] || {}; return x.k || x.f || 'Å'; }, fr = s => erDato(s.fr) ? s.fr : '9999', so = $('sort').value;
  const grad = s => { const n = vurd(s).niva; return n >= 4 ? 3 : n === 3 ? 2 : n ? 1 : 0; };
  l.sort((a, b) => (so === 'treff' ? (harProfil() ? grad(b) - grad(a) : 0) || fr(a).localeCompare(fr(b)) || vurd(b).sum - vurd(a).sum : so === 'frist' ? fr(a).localeCompare(fr(b)) || vurd(b).sum - vurd(a).sum : so === 'poeng' ? vurd(b).sum - vurd(a).sum : 0) || sn(a).localeCompare(sn(b), 'nb') || a.t.localeCompare(b.t, 'nb'));
  const filt = omr === 'hjem' ? kommune : fylke;
  $('antall').hidden = !filt; $('antall').innerHTML = filt ? `${l.length} i ${e(filt)} <button class="kn" data-nullstill>Vis alle steder</button>` : '';
  const ellers = omr === 'hjem' && harProfil() && !kommune ? stillinger.filter(s => !iHjem(s) && !skjult.has(s.id) && vurd(s).niva >= 4).sort((a, b) => vurd(b).sum - vurd(a).sum).slice(0, 8).sort((a, b) => fr(a).localeCompare(fr(b))) : [];
  const ikke = l.filter(s => !vurd(s).niva), v = (a, b) => l.filter(s => vurd(s).niva >= a && vurd(s).niva <= b);
  const g = !harProfil() ? [['andre', 'Alle stillinger', l, true]] : so === 'frist' ? [['best', 'Relevante, nærmeste frist først', v(1, 5), true], ['ellers', 'Svært relevant andre steder', ellers, true]] : [['best', 'Svært relevant', v(4, 5), true], ['rel', 'Relevant', v(3, 3), true], ['ellers', 'Svært relevant andre steder', ellers, true], ['kanskje', 'Kan passe', v(1, 2), !v(3, 5).length], ...(visAndre ? [['andre', 'Passer ikke profilen', ikke, true]] : [])];
  const forrige = Object.fromEntries([...$('liste').querySelectorAll('.gruppe')].map(d => [d.dataset.g, d.open]));
  const treff = l.some(s => vurd(s).niva);
  $('liste').innerHTML = (!l.length && !g.some(x => x[2].length) ? `<p>${!indeks.dager.length ? 'Ingen innhenting har kjørt ennå. Start «Daglig jobbsøk» under Actions i GitHub.' : lastet ? 'Ingen stillinger med disse valgene.' : 'Laster stillinger …'}</p>` : harProfil() && !treff ? `<p>${l.length ? `Ingen av de ${l.length} stillingene her passer profilen din.` : 'Ingen nye stillinger her.'}${valgtDag !== 'alle' ? ' Prøv «Alle aktive».' : ''}</p>` : '')
    + g.filter(x => x[2].length).map(([id, n, x, ap]) => `<details class="gruppe" data-g="${id}"${(forrige[id] ?? ap) ? ' open' : ''}><summary>${e(n)} <span class="tall">${x.length}</span></summary><div>${x.slice(0, vist[id] || 30).map(kort).join('')}${x.length > (vist[id] || 30) ? `<button class="kn" data-flere="${id}">Vis flere</button>` : ''}</div></details>`).join('')
    + (harProfil() && ikke.length ? `<button class="kn" data-andre style="margin-top:14px">${visAndre ? 'Skjul' : 'Vis'} ${ikke.length} som ikke passer</button>` : '');
}
// ---- Karriere ----
function tegnKarriere() {
  const apne = new Set([...$('veier').querySelectorAll('details[open]')].map(d => d.dataset.vei));
  const har = v => v.krav.filter(k => harKrav(k, profil, leder)).length;
  const mine = VEIER.filter(v => (v.fg || 'helse') === mittFelt());
  const ann = v => karriere.filter(s => (s.v || []).includes(v.id) && !annetYrke(s) && !(erDato(s.fr) && igjen(s.fr) < 0)).sort((a, b) => iHjem(b) - iHjem(a) || (erDato(a.fr) ? a.fr : '9').localeCompare(erDato(b.fr) ? b.fr : '9'));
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
function gjettFylke(t) { const n = {}, m = new Map(alt.flatMap(s => s.s).filter(x => x.k?.length > 3 && KART.some(k => k[0] === x.f)).map(x => [x.k, x.f])); for (const k of KART) m.set(k[0], k[0]); for (const o of t.split(/[^a-zæøåA-ZÆØÅ]+/)) if (m.has(o)) n[m.get(o)] = (n[m.get(o)] || 0) + 1; return Object.entries(n).sort((x, y) => y[1] - x[1])[0]?.[0] || ''; } function brukTekst(t) {
  if (t.replace(/\s/g, '').length < 40) return cvStatus('Fant nesten ingen tekst. Er PDF-en et skannet bilde, lim inn teksten nedenfor i stedet.');
  const f = profilFraCv(t), l = finnLeder(t); if (!f.length) return cvStatus('Fant ingen kjente kompetanser. Velg dem selv nedenfor.');
  const sted = hjem ? '' : gjettFylke(t); if (sted) { hjem = sted; omr = 'hjem'; lagre('hjem', hjem); } profil = f; leder = [...new Set([...leder, ...l])]; styrke = styrkeFraCv(t, f); titler = titlerFraCv(t); vurdNokkel = ''; valgtDag = 'alle'; velgPeriode();
  for (const [k, v] of Object.entries({ profil, leder, styrke, titler })) lagre(k, v);
  tegn(); const n = alt.filter(s => vurd(s).niva >= 3).length; cvStatus(`Fant ${f.length} kompetanser${titler.length ? ` og ${titler.length} yrkestitler` : ''}. ${n} aktive stillinger er relevante.${sted ? ` Fylke er satt til ${sted}.` : ''} Åpne Jobber.`);
}
function brukProfil(j) {
  if (!j || !Array.isArray(j.profil)) throw new Error('ukjent profilfil');
  profil = j.profil.filter(x => KOMP[x]); leder = (j.leder || []).filter(x => LP[x]); ord = (j.ord || []).map(String).slice(0, 20); hjem = KART.some(k => k[0] === j.hjem) ? j.hjem : ''; felt = FAGFELT[j.felt] ? j.felt : ''; styrke = j.styrke || {}; titler = (j.titler || []).map(String).slice(0, 12); vurdNokkel = ''; valgtDag = profil.length ? 'alle' : 'dag'; omr = hjem ? 'hjem' : 'landet'; fylke = kommune = ''; plan = j.plan || null; gjort = [];
  for (const [k, v] of Object.entries({ profil, leder, ord, hjem, felt, styrke, titler, plan, gjort })) lagre(k, v);
}
async function brukFil(f) {
  if (!f) return; if (f.size > 15e6) return cvStatus('Filen er for stor (maks 15 MB).');
  cvStatus('Leser filen …');
  try {
    const b = await f.arrayBuffer(), n = f.name.toLowerCase();
    if (n.endsWith('.doc')) return cvStatus('Gamle .doc-filer støttes ikke. Lagre CV-en som .docx eller PDF.');
    if (n.endsWith('.json')) { brukProfil(JSON.parse(new TextDecoder().decode(b))); lastAlt(); tegn(); return cvStatus('Profilen er lastet inn. Åpne Jobber eller Karriere.'); }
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
  else if ('andre' in d) { visAndre = !visAndre; tegn(); }
  else if ('nullstill' in d) { fylke = kommune = ''; tegn(); }
  else if (d.flere) { vist[d.flere] = (vist[d.flere] || 30) + 30; tegn(); }
  else if (d.stjerne) { const s = alleKjente().find(x => x.id === d.stjerne); if (stjerner[d.stjerne]) delete stjerner[d.stjerne]; else if (s) stjerner[s.id] = s; lagre('stjerner', stjerner); tegn(); }
  else if (d.skjul) { skjult.has(d.skjul) ? skjult.delete(d.skjul) : skjult.add(d.skjul); lagre('skjult', [...skjult].slice(-2000)); tegn(); }
  else if (d.klosse) { leder = leder.includes(d.klosse) ? leder.filter(x => x !== d.klosse) : [...leder, d.klosse]; lagre('leder', leder); tegn(); }
  else if (d.komp) { profil = profil.includes(d.komp) ? profil.filter(x => x !== d.komp) : [...profil, d.komp]; lagre('profil', profil); tegn(); }
  else if (d.ord) { ord.splice(+d.ord, 1); lagre('ord', ord); tegn(); }
});
document.addEventListener('toggle', ev => { const id = ev.target.dataset?.id; if (id) ev.target.open ? apen.add(id) : apen.delete(id); }, true);
document.addEventListener('change', ev => { const i = ev.target.dataset?.steg; if (i !== undefined) { gjort = ev.target.checked ? [...gjort, +i] : gjort.filter(x => x !== +i); lagre('gjort', gjort); } });
const settHjem = v => { hjem = v; omr = v ? 'hjem' : 'landet'; fylke = kommune = ''; lagre('hjem', hjem); nullVist(); lastAlt(); tegn(); };
$('hjem1').onchange = ev => settHjem(ev.target.value); $('hjem2').onchange = ev => settHjem(ev.target.value);
document.addEventListener('change', ev => { if (['feltvalg', 'feltkarriere'].includes(ev.target.id)) { felt = ev.target.value; lagre('felt', felt); tegn(); } });
$('dag').onchange = () => { valgtDag = $('dag').value; velgPeriode(); nullVist(); tegn(); };
$('filterknapp').onclick = () => { const h = $('filter').hidden = !$('filter').hidden; $('filterknapp').setAttribute('aria-expanded', !h); };
for (const id of ['sort', 'kilde', 'fast', 'ekstra', 'skjulte']) $(id).onchange = () => { nullVist(); lagre('filter', { sort: $('sort').value, fast: $('fast').checked, ekstra: $('ekstra').checked }); tegn(); };
$('sok').oninput = () => { nullVist(); tegn(); };
$('fil').onchange = ev => { brukFil(ev.target.files[0]); ev.target.value = ''; };
$('slipp').ondragover = ev => ev.preventDefault();
$('slipp').ondrop = ev => { ev.preventDefault(); brukFil(ev.dataTransfer.files[0]); };
$('lestekst').onclick = () => { brukTekst($('cvtekst').value); $('cvstatus').scrollIntoView({ block: 'center' }); };
$('ordskjema').onsubmit = ev => { ev.preventDefault(); const o = $('nyord').value.trim(); if (o && !ord.includes(o)) { ord.push(o); lagre('ord', ord); } $('nyord').value = ''; tegn(); };
$('slett').onclick = () => { brukProfil({ profil: [] }); $('cvtekst').value = ''; tegn(); cvStatus('Profilen er slettet fra denne enheten.'); scrollTo(0, 0); };

const fl = les('filter', {}); if (fl.sort) $('sort').value = fl.sort; $('fast').checked = !!fl.fast; $('ekstra').checked = !!fl.ekstra;
try {
  const r = await fetch('data/index.json', { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); indeks = await r.json();
  const f = Object.entries(indeks.kilder || {}).filter(([, k]) => k.ok === false).map(([n]) => n);
  if (indeks.merknad) melding(indeks.merknad);
  else if (f.length) melding(`Siste innhenting fra ${f.join(' og ')} feilet, så oversikten kan være ufullstendig.`);
  else if (indeks.oppdatert && Date.now() - Date.parse(indeks.oppdatert) > 36 * 36e5) melding('Oversikten er over halvannet døgn gammel. Sjekk «Daglig jobbsøk» under Actions i GitHub.');
  // Bare i den private forhåndsvisningen ligger en ferdig profil ved siden av siden.
  if (indeks.profilfil && !les('plan', null)) brukProfil(await (await fetch(indeks.profilfil)).json());
} catch { melding('Klarte ikke å laste stillingene. Last siden på nytt.'); }
tegn();
if (indeks.dager.length) await lastAlt();
