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
  { id: 'laerer', n: 'Lærer', g: 'Utdanning', v: 4, yrke: 1, o: ['lærer', 'lærere', 'lærar*', 'adjunkt*', 'lektor*', 'faglærer*', 'kontaktlærer*', 'grunnskolelærer*'] },
  { id: 'barnehagelaerer', n: 'Barnehagelærer', g: 'Utdanning', v: 4, yrke: 1, o: ['barnehagelærer*', 'barnehagelærar*', 'pedagogisk leder', 'pedagogisk leiar'] },
  { id: 'jurist', n: 'Jurist', g: 'Utdanning', v: 4, yrke: 1, o: ['jurist*', 'advokat*', 'juridisk utreder', 'statsadvokat*', 'politiadvokat*', 'master i rettsvitenskap', 'dommer*'] },
  { id: 'politi', n: 'Politiutdanning', g: 'Utdanning', v: 4, yrke: 1, o: ['politi', 'politibetjent*', 'etterforsker*', 'etterforskar*', 'politihøgskolen', 'politihøyskolen'] },
  { id: 'ingenior', n: 'Ingeniør', g: 'Utdanning', v: 4, yrke: 1, o: ['ingeniør*', 'sivilingeniør*', 'overingeniør*', 'elkraft*'] },
  { id: 'fagbrev_handverk', n: 'Håndverksfag', g: 'Utdanning', v: 4, yrke: 1, o: ['elektriker*', 'rørlegger*', 'tømrer*', 'snekker*', 'mekaniker*', 'sveiser*', 'frisør*', 'dekkmontør*', 'maler', 'murer*'] },
  { id: 'sosialfag', n: 'Helse- og sosialfaglig utdanning', g: 'Utdanning', v: 2, o: ['sosialfaglig*', 'helse- og sosialfag*', 'helse- og sosialfaglig*', '3-årig helse*', 'treårig helse*'] },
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

// Poeng: tittel/yrkeskategori teller tre ganger så mye som annonseteksten.
export function vurder(stilling, profil, ord = []) {
  const p = new Set(profil), kt = stilling.kt || [], kb = stilling.kb || [];
  let sum = 0; const treff = [];
  for (const id of kt) if (p.has(id) && KOMP[id]) { sum += KOMP[id].v * 3; treff.push([KOMP[id].v * 3, KOMP[id].n]); }
  for (const id of kb) if (p.has(id) && KOMP[id] && !kt.includes(id)) { sum += KOMP[id].v; treff.push([KOMP[id].v, KOMP[id].n]); }
  const felt = [stilling.t, stilling.a, stilling.y].join(' ').toLowerCase();
  for (const o of ord) if (o && felt.includes(o.toLowerCase())) { sum += 9; treff.push([9, '«' + o + '»']); }
  let merknad = '';
  const krav = kt.filter(id => KOMP[id]?.yrke);
  if (krav.length && !krav.some(id => p.has(id))) {
    const apen = kb.some(id => KOMP[id]?.yrke && p.has(id));
    sum *= apen ? .5 : .15;
    const navn = krav.map(id => KOMP[id].n.toLowerCase()).join(' / ');
    merknad = apen ? `Tittelen etterspør ${navn}, men din utdanning er nevnt i annonsen` : `Etterspør ${navn}`;
  }
  if (/assistent(?!ans)|fagarbeider|ungdomsarbeider/i.test(stilling.t) && !merknad && profil.some(id => KOMP[id]?.yrke && !['helsefagarbeider', 'fagbrev_handverk'].includes(id))) {
    sum *= .4; merknad = 'Stillingen krever trolig ikke høyere utdanning';
  }
  const niva = sum >= 15 ? 3 : sum >= 8 ? 2 : sum >= 4 ? 1 : 0;
  return { sum, niva, merknad, treff: treff.sort((a, b) => b[0] - a[0]).map(x => x[1]) };
}
export const NIVA = ['', 'Mulig treff', 'Godt treff', 'Sterkt treff'];
