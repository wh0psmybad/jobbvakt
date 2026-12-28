// Felles kompetansekatalog og matching. Brukes både av nettsiden og av den daglige innhentingen.
// Søkeord: * = fri endelse/begynnelse, = foran ordet betyr at store/små bokstaver må stemme.
// yrke:1 = yrke med krav om bestemt utdanning/autorisasjon. gir = kompetanse som følger av utdanningen.
export const KATALOG = [
  // Helse- og sosialfaglige utdanninger
  { id: 'barnevernspedagog', n: 'Barnevernspedagog', g: 'Utdanning', v: 4, yrke: 1, gir: ['sosialfag', 'miljoterapi', 'barnevern'], o: ['barnevernspedagog*', 'barnevernpedagog*'] },
  { id: 'sosionom', n: 'Sosionom', g: 'Utdanning', v: 4, yrke: 1, gir: ['sosialfag', 'miljoterapi'], o: ['sosionom*', 'bachelor i sosialt arbeid'] },
  { id: 'vernepleier', n: 'Vernepleier', g: 'Utdanning', v: 4, yrke: 1, gir: ['sosialfag', 'miljoterapi'], o: ['vernepleier*', 'vernepleie'] },
  { id: 'sykepleier', n: 'Sykepleier', g: 'Utdanning', v: 4, yrke: 1, o: ['*sykepleier*', '*sjukepleiar*', 'bachelor i sykepleie'] },
  { id: 'psykolog', n: 'Psykolog', g: 'Utdanning', v: 4, yrke: 1, o: ['psykolog', 'psykologer', 'psykologspesialist*', 'psykologstilling*'] },
  { id: 'lege', n: 'Lege', g: 'Utdanning', v: 4, yrke: 1, o: ['lege', 'leger', 'overlege*', 'fastlege*', 'legespesialist*', 'legevikar*', 'lis1', 'lis2', 'lis3', 'psykiater*', 'tannlege*'] },
  { id: 'helsefagarbeider', n: 'Helsefagarbeider', g: 'Utdanning', v: 4, yrke: 1, o: ['helsefagarbeider*', 'helsefagarbeidar*', 'hjelpepleier*', 'omsorgsarbeider*'] },
  { id: 'ergofysio', n: 'Ergo- eller fysioterapeut', g: 'Utdanning', v: 4, yrke: 1, o: ['ergoterapeut*', 'fysioterapeut*'] },
  { id: 'bioingenior', n: 'Bioingeniør eller radiograf', g: 'Utdanning', v: 4, yrke: 1, o: ['bioingeniør*', 'radiograf*', 'farmasøyt*', 'jordmor*', 'tannpleier*', 'helsesekretær*'] },
  { id: 'laerer', n: 'Lærer', g: 'Utdanning', v: 4, yrke: 1, o: ['lærer', 'lærere', 'lærar*', 'adjunkt*', 'lektor*', 'yrkesfaglær*', '*faglærar*', 'faglærer*', 'kontaktlærer*', 'grunnskolelærer*'] },
  { id: 'barnehagelaerer', n: 'Barnehagelærer', g: 'Utdanning', v: 4, yrke: 1, o: ['barnehagelærer*', 'barnehagelærar*', 'pedagogisk leder', 'pedagogisk leiar'] },
  { id: 'jurist', n: 'Jurist', g: 'Utdanning', v: 4, yrke: 1, o: ['jurist*', 'advokat*', 'juridisk utreder', 'statsadvokat*', 'politiadvokat*', 'master i rettsvitenskap', 'dommer*'] },
  { id: 'politi', n: 'Politiutdanning', g: 'Utdanning', v: 4, yrke: 1, o: ['politi', 'politibetjent*', 'etterforsker*', 'etterforskar*', 'politihøgskolen', 'politihøyskolen'] },
  { id: 'brann', n: 'Brannfaglig utdanning', g: 'Utdanning', v: 4, yrke: 1, o: ['brannkonstabel*', 'brannmester*', 'utrykningsleder*'] },
  { id: 'prest', n: 'Prest eller kirkelig utdanning', g: 'Utdanning', v: 4, yrke: 1, o: ['prest', 'prester', 'sokneprest*', 'prostiprest*', 'kantor*', 'kateket*', 'diakon*', 'religiøst arbeid'] },
  { id: 'ingenior', n: 'Ingeniør', g: 'Utdanning', v: 4, yrke: 1, o: ['ingeniør*', 'sivilingeniør*', 'overingeniør*', 'elkraft*'] },
  { id: 'fagbrev_handverk', n: 'Håndverksfag', g: 'Utdanning', v: 4, yrke: 1, o: ['elektriker*', 'rørlegger*', 'tømrer*', 'snekker*', 'mekaniker*', 'sveiser*', 'frisør*', 'dekkmontør*', 'maler', 'murer*'] },
  { id: 'sosialfag', n: 'Helse- og sosialfaglig utdanning', g: 'Utdanning', v: 2, o: ['sosialfaglig*', 'sosiale fagfelt', 'helse- og sosialfag*', 'helse- og sosialfaglig*', '3-årig helse*', 'treårig helse*'] },
  { id: 'master', n: 'Mastergrad', g: 'Utdanning', v: 1, o: ['master', 'mastergrad*', 'masterstudent*', 'masteroppgave*', 'høyere grad'] },
  { id: 'videreutdanning', n: 'Videreutdanning psykisk helse/rus', g: 'Utdanning', v: 3, o: ['videreutdanning i psykisk*', 'videreutdanning i rus*', 'videreutdanning innen psykisk*', 'videreutdanning innen rus*'] },
  // Fagområder
  { id: 'rus', n: 'Rus og avhengighet', g: 'Fagområde', v: 4, o: ['rus', 'rusfelt*', 'rusbehandl*', 'rusomsorg*', 'rusarbeid*', 'ruskonsulent*', 'rusavhengig*', 'rusmid*', 'ruslid*', 'rusproblem*', 'rustjenest*', 'rusteam*', 'rusenhet*', 'avhengighetsbehandl*', 'avhengighetsmedisin*', 'avhengighetslid*', 'rus- og avhengighet*', 'lavterskel*', '=TSB', '=LAR', 'tverrfaglig spesialisert*'] },
  { id: 'psykisk', n: 'Psykisk helse', g: 'Fagområde', v: 4, o: ['psykisk helse*', 'psykisk uhelse', 'psykiske lidelser', 'psykiatri*', 'psykososialt arbeid', 'psykososial oppfølging', 'psykososiale tjenester', 'psykisk sykdom', 'dps', 'distriktspsykiatrisk*'] },
  { id: 'rop', n: 'ROP og FACT/ACT', g: 'Fagområde', v: 4, o: ['=ROP', '=ROP-*', '=FACT', '=FACT-*', '=ACT-team*', 'samtidig rus*', 'housing first'] },
  { id: 'ettervern', n: 'Ettervern og oppfølging i bolig', g: 'Fagområde', v: 4, o: ['ettervern*', 'boligsosial*', 'booppfølg*', 'miljøvaktmester*', 'oppfølgingstjenest*'] },
  { id: 'barnevern', n: 'Barnevern', g: 'Fagområde', v: 4, o: ['barnevern', 'barnevernet', 'barnevernfaglig*', 'barnevernsfaglig*', 'barnevernstjenest*', 'barneverntjenest*', 'barnevernsinstitusjon*', 'barnevernsinstitusjon*', 'barneverninstitusjon*', 'bufetat*', 'bufdir*', 'omsorgssenter*', 'barnevernsvakt*', 'barnevernskonsulent*', 'barnevernskurator*', 'fosterhjem*'] },
  { id: 'ungdom', n: 'Barn og ungdom', g: 'Fagområde', v: 2, o: ['ungdom', 'ungdommer', 'ungdomskoordinator*', 'ungdomsarbeid*', 'ungdomsinstitusjon*', 'ungdomskontakt*', 'ungdomstrinn*', 'barn og unge', 'barn og ungdom', 'barne- og ungdoms*', 'utekontakt*', 'fritidsklubb*'] },
  { id: 'miljoterapi', n: 'Miljøterapi', g: 'Fagområde', v: 4, o: ['miljøterap*', 'miljøarbeid*', 'miljøpersonale'] },
  { id: 'traume', n: 'Traumebevisst arbeid', g: 'Fagområde', v: 3, o: ['traume*', 'traumat*'] },
  { id: 'familie', n: 'Familie- og pårørendearbeid', g: 'Fagområde', v: 3, o: ['pårørende*', 'familiearbeid*', 'familieterap*', 'familievern*', 'familieveileder*', 'familierådgiv*', 'familiesenter*', 'familieteam*'] },
  { id: 'vold', n: 'Vold i nære relasjoner', g: 'Fagområde', v: 3, o: ['vold i nære', 'voldsutsatt*', 'krisesenter*', 'overgrepsmottak*', 'volds- og aggresjon*'] },
  { id: 'konflikt', n: 'Konfliktarbeid og kriminalitetsforebygging', g: 'Fagområde', v: 3, o: ['konfliktråd*', 'konflikthåndter*', 'ungdomsstraff*', 'ungdomsoppfølging*', 'gjenopprettende*', 'mekling*', 'megling*', 'kriminalomsorg*', 'kriminalitetsforebygg*', 'friomsorg*', 'straffegjennomføring*', 'slt-koordinator*', 'fengsel*'] },
  { id: 'funksjon', n: 'Funksjonsnedsettelse', g: 'Fagområde', v: 2, o: ['utviklingshem*', 'funksjonsneds*', 'habilitering*', 'bofellesskap*', 'bolig med heldøgns*', 'autis*', 'brukerstyrt personlig*', '=BPA'] },
  { id: 'eldre', n: 'Eldreomsorg og hjemmetjeneste', g: 'Fagområde', v: 2, o: ['sykehjem*', 'sjukeheim*', 'hjemmetjenest*', 'hjemmesykepl*', 'eldreomsorg*', 'demens*', 'omsorgssenter*'] },
  { id: 'integrering', n: 'Flyktning og integrering', g: 'Fagområde', v: 2, o: ['flyktning*', 'integrering*', 'asylmottak*', 'enslige mindreårige*', 'introduksjonsprogram*'] },
  { id: 'nav', n: 'NAV og arbeidsinkludering', g: 'Fagområde', v: 3, o: ['=NAV-kontor*', '=NAV-veileder*', '=Nav-kontor*', '=Nav-veileder*', 'veileder nav', 'veileder i nav', 'sosialtjenest*', 'sosiale tjenester', 'økonomisk sosialhjelp', 'arbeidsinkluder*', 'jobbspesialist*', 'individuell jobbstøtte', 'arbeidsrettet*', 'kvalifiseringsprogram*'] },
  { id: 'folkehelse', n: 'Folkehelse og forebygging', g: 'Fagområde', v: 2, o: ['folkehelse*', 'forebyggende arbeid', 'forebyggingsarbeid*', 'helsefremmende*'] },
  { id: 'spesped', n: 'Spesialpedagogikk', g: 'Fagområde', v: 2, o: ['spesialpedagog*', '=PPT', 'pedagogisk-psykologisk*', 'tilpasset opplæring', 'miljøveileder*', 'sosialpedagog*', 'sosiallærer*'] },
  { id: 'skole', n: 'Skole, SFO og barnehage', g: 'Fagområde', v: 1, o: ['skole', 'skolen', 'sfo', 'barnehage', 'barnehagen', 'elevassistent*', 'assistent skole'] },
  // Arbeidsmåter og roller
  { id: 'behandling', n: 'Behandling og kartlegging', g: 'Rolle og metode', v: 3, o: ['behandler', 'behandlere', 'behandlerstilling*', 'behandlingsplan*', 'utredning og behandling', 'poliklinikk*', 'kartleggingsverktøy*', 'terapeut', 'terapeuter', 'samtaleterapi*', 'gruppeterapi*', 'gruppebehandl*'] },
  { id: 'mi', n: 'Motiverende samtale og kognitiv metode', g: 'Rolle og metode', v: 3, o: ['motiverende intervju*', 'motiverende samtale*', 'motiverende samtaler', 'kognitiv terapi*', 'kognitiv atferd*', 'recovery*', 'tilbakefallsforebygg*', 'mentalisering*'] },
  { id: 'akutt', n: 'Akutt- og krisearbeid', g: 'Rolle og metode', v: 3, o: ['akuttinstitusjon*', 'akuttplass*', 'akuttavdeling*', 'krisehåndter*', 'krisearbeid*', 'kriseintervensjon*', 'krise- og*', 'ambulant*', 'oppsøkende*'] },
  { id: 'radgiver', n: 'Rådgivning', g: 'Rolle og metode', v: 2, o: ['rådgiver', 'rådgivere', 'seniorrådgiver*', 'spesialrådgiver*', 'fagrådgiver*', 'rådgiving*', 'rådgjevar*', 'konsulent', 'spesialkonsulent*', 'fagkonsulent*'] },
  { id: 'koordinator', n: 'Koordinering', g: 'Rolle og metode', v: 2, o: ['*koordinator', '*koordinatorer', 'koordinerende enhet', 'koordinering av tjenester', 'individuell plan', 'ansvarsgruppe*'] },
  { id: 'saksbehandling', n: 'Saksbehandling og forvaltning', g: 'Rolle og metode', v: 2, o: ['saksbehandl*', 'forvaltningslov*', 'vedtak', 'enkeltvedtak*', 'offentlig forvaltning'] },
  { id: 'veiledning', n: 'Veiledning og undervisning', g: 'Rolle og metode', v: 1, o: ['veiledning', 'veileder', 'veiledere', 'rettleiar*', 'foreldreveiledning*', 'kursholder*', 'undervisning'] },
  { id: 'fagutvikling', n: 'Fagutvikling og forskning', g: 'Rolle og metode', v: 2, o: ['fagutvikl*', 'fagkoordinator*', 'fagleder*', 'faglig leder', 'forskningsassistent*', 'forsker*', 'stipendiat*', 'kvalitativ metode', 'kvalitetsutvikl*', 'høgskolelektor*', 'høyskolelektor*', 'universitetslektor*'] },
  { id: 'ledelse', n: 'Ledelse', g: 'Rolle og metode', v: 2, o: ['avdelingsleder*', 'enhetsleder*', 'seksjonsleder*', 'teamleder*', 'institusjonsleder*', 'virksomhetsleder*', 'daglig leder', 'personalansvar*', 'lederstilling*', 'ledererfaring*', 'personalledelse*'] },
  { id: 'prosjekt', n: 'Prosjektarbeid', g: 'Rolle og metode', v: 1, o: ['prosjektleder*', 'prosjektledelse*', 'prosjektarbeid*', 'prosjektmedarbeider*', 'prosjektkoordinator*'] },
  { id: 'erfaring', n: 'Erfaringskonsulent og brukermedvirkning', g: 'Rolle og metode', v: 2, o: ['erfaringskonsulent*', 'brukermedvirkning*', 'erfaringsmedarbeider*'] },
  { id: 'beredskap', n: 'Beredskap, sikkerhet og forsvar', g: 'Rolle og metode', v: 2, o: ['beredskap*', 'heimevern*', 'forsvaret', 'innsatsstyrke*', 'totalforsvar*', 'militær*', 'vekter*', 'befal*', 'offiser*'] },
  { id: 'turnus', n: 'Turnusarbeid', g: 'Rolle og metode', v: .5, o: ['turnus*', 'medleverturnus*', 'langvakt*'] },
  { id: 'forerkort', n: 'Førerkort', g: 'Rolle og metode', v: .5, o: ['førerkort*', 'førarkort*'] },
  // Andre felt, slik at også andre CV-er gir treff
  { id: 'butikk', n: 'Butikk og salg', g: 'Flere fagfelt', v: 3, o: ['butikk*', 'selger*', 'kundeservice*', 'kundebehandler*', 'kasse', 'key account*'] },
  { id: 'kontor', n: 'Kontor og administrasjon', g: 'Flere fagfelt', v: 2, o: ['sekretær*', 'administrasjonskonsulent*', 'førstekonsulent*', 'arkiv*', 'resepsjon*', 'kontormedarbeider*'] },
  { id: 'okonomi', n: 'Økonomi og regnskap', g: 'Flere fagfelt', v: 3, o: ['regnskap*', 'økonom', 'økonomer', 'controller*', 'revisor*', 'økonomikonsulent*', 'økonomirådgiver*', 'lønnskonsulent*'] },
  { id: 'hr', n: 'HR og personal', g: 'Flere fagfelt', v: 3, o: ['=HR', '=HR-*', 'rekrutterer*', 'personalrådgiver*', 'personalkonsulent*'] },
  { id: 'it', n: 'IT og utvikling', g: 'Flere fagfelt', v: 3, o: ['systemutvikler*', 'utvikler', 'utviklere', 'programmer*', 'it-konsulent*', 'infrastruktur*', 'dataanaly*', 'frontend*', 'backend*', 'informasjonssikkerhet*'] },
  { id: 'kommunikasjonsfag', n: 'Kommunikasjon og media', g: 'Flere fagfelt', v: 3, o: ['kommunikasjonsrådgiver*', 'journalist*', 'markedsfør*', 'innholdsprodusent*'] },
  { id: 'innkjop', n: 'Innkjøp', g: 'Flere fagfelt', v: 3, o: ['anskaffels*', 'innkjøper*', 'innkjøpsrådgiv*'] },
  { id: 'bygg', n: 'Bygg og anlegg', g: 'Flere fagfelt', v: 3, o: ['byggeleder*', 'anleggsleder*', 'anleggsarbeid*', 'betong*', 'byggeplass*', 'maskinfører*'] },
  { id: 'industri', n: 'Industri og produksjon', g: 'Flere fagfelt', v: 3, o: ['prosessoperatør*', 'produksjonsoperatør*', 'produksjonsmedarbeider*', 'industriarbeid*', 'produksjonsleder*'] },
  { id: 'natur', n: 'Landbruk, havbruk og natur', g: 'Flere fagfelt', v: 3, o: ['havbruk*', 'akvakultur*', 'røkter*', 'landbruk*', 'skogbruk*', 'naturforvaltning*'] },
  { id: 'kultur', n: 'Kultur og fritid', g: 'Flere fagfelt', v: 3, o: ['kulturskole*', 'kulturkonsulent*', 'bibliotek*', 'museum*', 'arrangement*'] },
  { id: 'renhold', n: 'Renhold', g: 'Flere fagfelt', v: 3, o: ['renhold*', 'reinhald*'] },
  { id: 'kokk', n: 'Kokk og servering', g: 'Flere fagfelt', v: 3, o: ['kokk', 'kokker', 'servitør*', 'kjøkken*', 'servering*'] },
  { id: 'transport', n: 'Transport og lager', g: 'Flere fagfelt', v: 3, o: ['sjåfør*', 'lagermedarbeider*', 'logistikk*', 'truckfører*', 'bussjåfør*'] },
];
export const KOMP = Object.fromEntries(KATALOG.map(k => [k.id, k]));
const esc = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
const uttrykk = ord => {
  const cs = ord[0] === '='; if (cs) ord = ord.slice(1);
  const f = ord[0] === '*', b = ord.at(-1) === '*';
  const kjerne = esc(ord.replace(/^\*|\*$/g, '')).replace(/ /g, '\\s+');
  return new RegExp((f ? '' : '(?<![\\p{L}\\d])') + kjerne + (b ? '' : '(?![\\p{L}\\d])'), cs ? 'u' : 'iu');
};
for (const k of KATALOG) k.re = k.o.map(uttrykk);

export const finnKomp = tekst => KATALOG.filter(k => k.re.some(r => r.test(tekst))).map(k => k.id);

export function profilFraCv(tekst) {
  const s = new Set(finnKomp(tekst));
  for (const id of [...s]) for (const g of KOMP[id].gir || []) s.add(g);
  return [...s];
}
// Det CV-en nevner ofte, veier tyngre enn det som bare er nevnt én gang.
export function styrkeFraCv(tekst, profil) {
  const ut = {};
  for (const id of profil) { let n = 0; for (const r of KOMP[id].re) n += (tekst.match(new RegExp(r.source, r.flags + 'g')) || []).length; ut[id] = +(1 + Math.min(.6, .15 * Math.max(0, n - 1))).toFixed(2); }
  return ut;
}
// Yrkestitler du har hatt, også utenfor katalogen.
const TITTEL = /(?<!\p{L})\p{L}{3,}(?:leder|konsulent|rådgiver|arbeider|terapeut|tekniker|ansvarlig|medarbeider|koordinator|operatør|fører|veileder|behandler|pedagog|lærer|ingeniør|utvikler|sekretær|montør|mekaniker|selger|sjef|inspektør|kontrollør|journalist|designer|analytiker)(?!\p{L})/giu;
export const titlerFraCv = tekst => [...new Set((tekst.match(TITTEL) || []).map(x => x.toLowerCase()))].filter(x => !/^(prosjektmedarbeider|medarbeider|samarbeider)$/.test(x)).slice(0, 12);

// Nærliggende felt: kompetanse som ofte er overførbar, slik at også stillinger du ikke har tenkt på, kommer med.
const NAER = {
  rus: ['psykisk', 'rop', 'ettervern', 'konflikt', 'nav', 'folkehelse'], psykisk: ['rus', 'rop', 'familie', 'nav', 'folkehelse'], ettervern: ['rop', 'konflikt', 'nav', 'integrering'],
  barnevern: ['ungdom', 'familie', 'konflikt', 'integrering', 'vold', 'spesped'], miljoterapi: ['funksjon', 'integrering', 'spesped', 'rop'], traume: ['vold', 'integrering', 'familie'],
  familie: ['vold', 'barnevern'], behandling: ['mi', 'familie', 'nav'], mi: ['behandling', 'nav', 'folkehelse'], akutt: ['vold', 'beredskap', 'konflikt'], ungdom: ['konflikt', 'spesped'], beredskap: ['akutt'],
  laerer: ['spesped', 'integrering'], barnehagelaerer: ['spesped', 'familie'], sykepleier: ['folkehelse', 'eldre'], helsefagarbeider: ['eldre', 'funksjon'], nav: ['integrering', 'saksbehandling'],
  butikk: ['kontor'], kontor: ['saksbehandling', 'okonomi', 'hr'], okonomi: ['innkjop', 'kontor'], hr: ['kontor', 'radgiver'], it: ['prosjekt'], ingenior: ['bygg', 'industri', 'prosjekt'], bygg: ['industri', 'transport'], transport: ['industri', 'bygg'], industri: ['transport'], kokk: ['butikk'],
};

// Småjobber og stillinger som normalt ikke krever høyere utdanning.
const EKSTRA = /assistent(?!ans)|fagarbeider|ungdomsarbeider|støttekontakt|avlaster|nattevakt|nattevakter|ekstrahjelp|ekstravakt|ringevikar|tilkalling|sommerjobb|sommervikar|feriejobb|feriehjelp|(?<!\p{L})bpa(?!\p{L})|ufaglært/iu;
const LEDER = /(avdelings|enhets|seksjons|team|tjeneste|institusjons|virksomhets|fag|gruppe)(leder|leiar)|assisterende (leder|institusjon)|nestleder|daglig leder|fagansvarlig|ledende/i;
const FAGROLLE = /rådgiver|rådgjevar|konsulent|koordinator|veileder|rettleiar|saksbehandler|behandler|terapeut|kontaktperson/i;
const harHoyere = p => p.some(id => KOMP[id]?.yrke && !['helsefagarbeider', 'fagbrev_handverk'].includes(id));

// En stilling passer bare når faget ditt (eller et nærliggende felt) står i tittel eller yrkeskategori, eller når det er en
// leder- eller fagrolle der annonseteksten tydelig nevner faget ditt. Generelle ord som veiledning og turnus gir aldri treff alene.
export function vurder(stilling, profil, ord = [], valg = {}) {
  const p = new Set(profil), st = valg.styrke || {}, w = id => KOMP[id].v * (st[id] || 1);
  const kt = (stilling.kt || []).filter(id => KOMP[id]), kb = (stilling.kb || []).filter(id => KOMP[id] && !kt.includes(id));
  const ka = (stilling.ka || []).filter(id => KOMP[id]?.g === 'Fagområde' && !kt.includes(id) && p.has(id));   // arbeidsgiverens fagfelt
  const iTittel = kt.filter(id => p.has(id)), iTekst = [...new Set([...kb.filter(id => p.has(id)), ...ka])];
  const naer = new Set(profil.flatMap(id => NAER[id] || [])), nTittel = kt.filter(id => !p.has(id) && naer.has(id)), nTekst = kb.filter(id => !p.has(id) && naer.has(id));
  let sum = 0;
  for (const id of iTittel) sum += w(id) * 3;
  for (const id of iTekst) sum += w(id);
  for (const id of ka) sum += w(id) * (kb.includes(id) ? 1 : .5);
  for (const id of nTittel) sum += KOMP[id].v * 1.5;
  for (const id of nTekst) sum += KOMP[id].v * .3;
  const felt = [stilling.t, stilling.a, stilling.y].join(' ').toLowerCase(), tl = stilling.t.toLowerCase();
  const egne = ord.filter(o => o && felt.includes(o.toLowerCase())); sum += egne.length * 9;
  const hatt = (valg.titler || []).filter(t => tl.includes(t)); if (hatt.length) sum += 8;
  const leder = LEDER.test(stilling.t) || /leder innenfor/i.test(stilling.y || '');
  const erKjerne = id => KOMP[id].v >= 3 || ['sosialfag', 'beredskap'].includes(id);
  const kjerne = iTittel.some(erKjerne) || hatt.length > 0, kjerneTekst = iTekst.some(id => KOMP[id].v >= 3 && (KOMP[id].v >= 4 || KOMP[id].g === 'Flere fagfelt'));
  const lederplus = leder && valg.leder && (kjerne || kjerneTekst); if (lederplus) sum += 6;
  let maks = 5, merknad = '';
  const krav = kt.filter(id => KOMP[id].yrke);
  if (krav.length && !krav.some(id => p.has(id))) {
    const navn = krav.map(id => KOMP[id].n.toLowerCase()).join(' / ');
    if (kb.some(id => KOMP[id].yrke && p.has(id))) { maks = krav.some(id => KOMP[id].re.some(r => r.test(stilling.t))) ? 2 : 4; if (maks === 2) merknad = `Tittelen etterspør ${navn}, men din utdanning er nevnt i annonsen`; }
    else { maks = 0; merknad = `Etterspør ${navn}`; }
  }
  if (harHoyere(profil) && !valg.ekstra && EKSTRA.test(stilling.t)) { maks = 0; merknad ||= 'Assistent-, ekstra- eller sommerjobb'; }
  if (!kjerne && !merknad && !(kjerneTekst && (leder || FAGROLLE.test(stilling.t)))) maks = nTittel.some(id => KOMP[id].v >= 2) && kjerneTekst ? 3 : 0;
  if (/kirurgi|økonomi|fysioterap|hjemmetjeneste|pleie og omsorg|sykehjem|skolehelse/i.test(stilling.t) && !kjerne) maks = Math.min(maks, 1);
  if (/skole|skule|sfo/i.test(stilling.t + ' ' + stilling.a) && leder && !p.has('laerer') && !p.has('barnehagelaerer')) { maks = Math.min(maks, 1); merknad ||= 'Skoleledelse krever ofte lærerutdanning'; }
  if (valg.leder && !valg.personal && /direktør|kommunalsjef|virksomhetsleder|institusjonsleder|tjenesteleder|barnevernleder/i.test(stilling.t)) { maks = Math.min(maks, 2); merknad ||= 'Krever trolig dokumentert personalansvar. Et mål på lengre sikt'; }
  if (/politidistrikt|politiet/i.test(stilling.a) && leder && !p.has('politi')) { maks = 0; merknad = 'Lederstillinger i politiet krever ofte Politihøgskolen'; }
  if (!kjerne && /naturvitenskap|ingeniør|industri|bygg|håndverk/i.test(stilling.y || '') && !iTekst.some(id => KOMP[id].g === 'Flere fagfelt')) maks = 0; if (egne.length) maks = 5;
  if (/vikar|engasjement/i.test(stilling.typ || '') && maks) sum -= 2;
  const niva = Math.min(maks, sum >= 32 ? 5 : sum >= 22 ? 4 : sum >= 14 ? 3 : sum >= 8 ? 2 : sum >= 4 ? 1 : 0);
  // Begrunnelse i klartekst
  const n = l => l.sort((a, b) => w(b) - w(a)).slice(0, 4).map(id => KOMP[id].n.toLowerCase()), og = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' og ' + l.at(-1) : l[0], hv = [];
  if (hatt.length) hv.push(`Du har hatt samme type stilling (${og(hatt.slice(0, 2))}).`);
  const it = iTittel.filter(id => KOMP[id].v >= 1), ib = iTekst.filter(id => KOMP[id].v >= 1);
  if (it.length) hv.push(`Stillingen handler om ${og(n(it))}, som du kan dokumentere.`);
  if (ib.length) hv.push(`${it.length ? 'Annonsen nevner også' : 'Annonsen nevner'} ${og(n(ib))}.`);
  if (nTittel.length) hv.push(`Nærliggende felt der erfaringen din kan overføres: ${og(n(nTittel))}.`);
  if (lederplus) hv.push('Gir ledererfaring.');
  if (egne.length) hv.push(`Treffer søkeordet ditt ${og(egne)}.`);
  return { sum, niva, merknad, hvorfor: hv.join(' ') };
}
export const NIVA = ['', 'Kan passe', 'Kan passe', 'Relevant', 'Svært relevant', 'Svært relevant'];
