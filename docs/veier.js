// Karriereveier og byggeklosser for lederrollen. Brukes av nettsiden og av den daglige innhentingen.
// Innholdet er generelt. Personlige råd ligger bare i profilfilen brukeren selv laster inn på sin enhet.
import { KOMP } from './match.js?v=4';

export const LEDER = [
  { id: 'lederutd', n: 'Lederutdanning', re: /årsstudium i ledelse|lederutdanning|master i ledelse|ledelse \(\d+ ?(stp|sp)|studiepoeng i ledelse|offentlig ledelse/i, tips: 'Et årsstudium eller enkeltemner i ledelse på 30 til 60 studiepoeng kan tas ved siden av jobb. Flere annonser godtar det i stedet for ledererfaring.' },
  { id: 'fagansvar', n: 'Fagansvar for en tjeneste', re: /fagansvar|med ansvar for|ansvar for ettervern|fagansvarlig/i, tips: 'Be om et avgrenset fagområde med skriftlig mandat, ikke bare en uformell rolle. Da kan det dokumenteres i CV-en.' },
  { id: 'opplaring', n: 'Opplæring av kolleger', re: /instruktør|lokaltrener|kursholder|holdt kurs|opplæring av/i, tips: 'Ta ansvar for et fast internkurs eller opplæringen av nyansatte.' },
  { id: 'hms', n: 'HMS, verneombud eller LAMU', re: /verneombud|LAMU|arbeidsmiljøutvalg|\bHMS\b|tillitsvalgt/i, tips: 'Still som verneombud eller representant i arbeidsmiljøutvalget. Det gir innsikt i arbeidsmiljøloven og drift.' },
  { id: 'turnus', n: 'Turnus og bemanning', re: /turnuskurs|turnusplan|bemanningsplan|arbeidstidsplan/i, tips: 'Tilby deg å sette opp turnus eller ferieplan sammen med lederen din. Kunnskap om turnus etterspørres i mange lederannonser.' },
  { id: 'militar', n: 'Lagfører eller befal', re: /lagfører|befal|troppssjef|gruppebefal|offiser/i, tips: 'Beskriv det sivilt: hvor mange du ledet, hvor lenge og med hvilket ansvar.' },
  { id: 'vakt', n: 'Vaktleder eller ansvarsvakt', re: /vaktleder|ansvarsvakt|vaktansvar|skiftleder/i, tips: 'Den raskeste veien til reell ledelse i drift. Be om å stå som ansvarsvakt eller stedfortreder ved fravær.' },
  { id: 'prosjekt', n: 'Ledet et prosjekt', re: /prosjektleder|ledet (et )?prosjekt|prosjektledelse/i, tips: 'Velg noe lite med mål, frist og evaluering, for eksempel et nytt kurs eller en ny rutine. Mål resultatet.' },
  { id: 'personal', n: 'Personalansvar', re: /personalansvar|personalleder|medarbeidersamtale/i, tips: 'Dette skiller oftest søkerne. Et vikariat som avdelingsleder eller stedfortreder på 6 til 12 måneder er ofte veien inn.' },
  { id: 'okonomi', n: 'Budsjettansvar', re: /budsjettansvar|økonomiansvar|budsjett/i, tips: 'Be om å følge budsjettet for ett tiltak, eller ta kassereransvar i et styre.' },
  { id: 'styre', n: 'Styreverv', re: /styremedlem|styreleder|styreverv/i, tips: 'Et verv i en frivillig organisasjon gir erfaring med strategi, økonomi og ansvar.' },
];
export const LP = Object.fromEntries(LEDER.map(l => [l.id, l]));

const LEDERTITTEL = /(?<!\p{L})(avdelingsleder|avdelingsleiar|enhetsleder|einingsleiar|seksjonsleder|teamleder|teamleiar|nestleder|assisterende leder|assisterende institusjon|stedfortredende leder|gruppeleder)/iu;
// krav: hver post er oppfylt når én av id-ene finnes i kompetansen eller i byggeklossene ('l:' foran).
export const VEIER = [
  { id: 'institusjon', gr: 'neste', n: 'Assisterende leder i ungdomsinstitusjon', hv: 'Mellomledelse i et fagfelt der miljøterapeutisk erfaring teller tungt. Gir personal-, turnus- og driftsansvar.',
    krav: [['sosialfag'], ['barnevern'], ['l:lederutd'], ['l:personal'], ['l:turnus']], re: LEDERTITTEL, felt: ['barnevern'] },
  { id: 'avdeling', gr: 'neste', n: 'Avdelingsleder i bofellesskap eller oppfølgingsteam', hv: 'Ofte det første formelle personalansvaret i kommunen, gjerne for 10 til 20 årsverk.',
    krav: [['sosialfag'], ['psykisk', 'rus', 'funksjon'], ['l:lederutd'], ['l:personal'], ['l:turnus']], re: LEDERTITTEL, felt: ['funksjon', 'psykisk', 'rus', 'rop', 'ettervern'] },
  { id: 'fagleder', gr: 'neste', n: 'Fagleder eller ledende miljøterapeut', hv: 'Du leder faget, ikke alltid personalet. Kortest avstand fra en behandlerrolle.',
    krav: [['sosialfag'], ['psykisk', 'barnevern'], ['rus', 'traume'], ['master', 'videreutdanning'], ['l:opplaring', 'veiledning']], re: /(?<!\p{L})(fagleder|fagleiar|ledende miljøterapeut|fagansvarlig|fagkoordinator|faglig leder|fagutvikler)/iu, felt: ['psykisk', 'rus', 'rop', 'barnevern', 'miljoterapi'] },
  { id: 'nav', gr: 'neste', n: 'Avdelingsleder i Nav', hv: 'Tydelig lederlinje og god opplæring. Noen kontorer godtar fullført lederutdanning i stedet for personalansvar.',
    krav: [['sosialfag', 'master'], ['l:lederutd', 'l:personal'], ['nav', 'saksbehandling'], ['l:prosjekt', 'l:fagansvar']], re: LEDERTITTEL, arb: /(?<!\p{L})nav(?!\p{L})/iu },
  { id: 'ideell', gr: 'side', n: 'Leder i ideell eller privat virksomhet', hv: 'Mindre organisasjoner gir ofte lederansvar tidligere. Sjekk tariff, pensjon og hvor mye støtte en ny leder får.',
    krav: [['sosialfag'], ['rus', 'psykisk', 'barnevern'], ['miljoterapi'], ['l:lederutd'], ['l:personal']], re: new RegExp(LEDERTITTEL.source + '|daglig leder|institusjonsleder', 'iu'), arb: /aberia|bymisjon|blå kors|frelsesarme|crux|stiftels|stendi|humana|olivia|kirkens|tyrili| as$/i, felt: ['barnevern', 'psykisk', 'rus', 'miljoterapi'] },
  { id: 'beredskap', gr: 'side', n: 'Beredskap og sivilforsvar', hv: 'Kombinerer krisearbeid og militær bakgrunn. Fagfeltet leder mennesker i øvelser og hendelser.',
    krav: [['beredskap'], ['l:militar'], ['akutt'], ['master'], ['saksbehandling']], re: /sivilforsvar|beredskapsrådgiver|beredskapskoordinator|beredskapsleder|beredskapssjef|rådgiver.{0,25}beredskap/i },
  { id: 'hms', gr: 'side', n: 'HMS og rus i arbeidslivet', hv: 'Rusfaglig kunnskap er sjelden blant HMS-folk. Aktuelt i Forsvaret, bedriftshelsetjeneste og store virksomheter.',
    krav: [['l:hms'], ['rus'], ['sosialfag'], ['l:opplaring']], re: /(?<!\p{L})(hms|akan|bedriftshelsetjenest)/iu, ek: /ingeniør|bygg|anlegg|kvalitetsleder|entrepren/i },
  { id: 'koordinator', gr: 'side', n: 'Koordinator for ungdom og forebygging', hv: 'Ledelse uten personalansvar: du samler politi, barnevern, skole og helse om felles mål.',
    krav: [['ungdom'], ['koordinator', 'l:fagansvar'], ['barnevern', 'konflikt'], ['saksbehandling']], re: /ungdomskoordinator|slt|barnekoordinator|tryggest|flyktningkoordinator|kriminalitetsforebyggende|konfliktråd/i },
  { id: 'utvikling', gr: 'side', n: 'Prosjektleder i tjenesteutvikling', hv: 'Gir dokumenterbar erfaring med mål, budsjett og endringsarbeid. Et engasjement er ofte lettere å få enn en fast lederstilling.',
    krav: [['master'], ['l:prosjekt'], ['fagutvikling'], ['l:lederutd']], re: /prosjektleder|prosjektkoordinator|klyngekoordinator|innføringsleder|innovasjon/i, felt: ['psykisk', 'rus', 'barnevern', 'folkehelse', 'eldre', 'familie'], ek: /samferdsel|bygg|vei|anlegg|elektro|it-/i },
  { id: 'enhet', gr: 'sikte', n: 'Institusjonsleder eller enhetsleder', hv: 'Helhetlig ansvar for fag, folk og økonomi. I barnevernsinstitusjoner kreves relevant mastergrad eller tilsvarende av leder og stedfortreder fra 1. januar 2031.',
    krav: [['sosialfag'], ['master'], ['l:personal'], ['l:okonomi'], ['l:lederutd']], re: /institusjonsleder|institusjonssjef|enhetsleder|virksomhetsleder|barnevernleder|barnevernsleder/i, felt: ['barnevern', 'psykisk', 'rus', 'rop', 'funksjon'] },
  { id: 'navleder', gr: 'sikte', n: 'Leder av Nav-kontor eller kommunal tjeneste', hv: 'Strategisk ledelse. Dokumentert ledererfaring med personalansvar er som regel et krav.',
    krav: [['master'], ['l:personal'], ['l:okonomi'], ['l:lederutd'], ['nav', 'saksbehandling']], re: /leder,? nav|nav-leder|lede nav|nav .{0,60}leder|kontorleder|kommunalsjef|tjenesteleder/i, felt: ['nav', 'psykisk', 'rus', 'barnevern', 'integrering'] },

  { id: 'pedleder', fg: 'skole', gr: 'neste', n: 'Pedagogisk leder i barnehage', hv: 'Du leder det pedagogiske arbeidet og de ansatte på en avdeling.', krav: [['barnehagelaerer'], ['veiledning'], ['l:fagansvar']], re: /pedagogisk (leder|leiar)/i },
  { id: 'avdskole', fg: 'skole', gr: 'neste', n: 'Avdelingsleder i skole eller SFO', hv: 'Personal- og fagansvar for et trinn, et fagområde eller SFO.', krav: [['laerer'], ['veiledning'], ['l:lederutd'], ['l:personal']], re: /avdelingsleder|avdelingsleiar|sfo-leder|leder.{0,12}sfo|fagleder/i, arb: /skole|skule|sfo/i },
  { id: 'rektor', fg: 'skole', gr: 'sikte', n: 'Rektor eller styrer', hv: 'Helhetlig ansvar for fag, personal og økonomi.', krav: [['laerer', 'barnehagelaerer'], ['l:lederutd'], ['l:personal'], ['l:okonomi']], re: /(?<!\p{L})(rektor|styrer|styrar|barnehageleder|barnehagesjef)/iu, ek: /styrerom|styrerepr/i },
  { id: 'teamtek', fg: 'teknikk', gr: 'neste', n: 'Teamleder i IT, teknikk eller industri', hv: 'Kombinerer faglig tyngde med ansvar for et lite team.', krav: [['it', 'ingenior', 'industri', 'fagbrev_handverk', 'bygg'], ['l:fagansvar'], ['l:prosjekt'], ['l:personal']], re: new RegExp(LEDERTITTEL.source + '|skiftleder|produksjonsleder|arbeidsleder', 'iu'), tittelfelt: ['it', 'ingenior', 'industri', 'fagbrev_handverk', 'bygg'] },
  { id: 'prosjtek', fg: 'teknikk', gr: 'side', n: 'Prosjekt-, bygge- eller anleggsleder', hv: 'Ansvar for mål, framdrift og økonomi, ofte uten fast personalansvar.', krav: [['bygg', 'ingenior', 'it', 'fagbrev_handverk'], ['l:prosjekt'], ['l:hms'], ['l:okonomi']], re: /prosjektleder|byggeleder|anleggsleder|prosjekteringsleder/i },
  { id: 'teksjef', fg: 'teknikk', gr: 'sikte', n: 'Driftsleder eller teknisk sjef', hv: 'Samlet ansvar for drift, folk og budsjett.', krav: [['it', 'ingenior', 'bygg', 'industri'], ['l:personal'], ['l:okonomi'], ['l:lederutd']], re: /teknisk sjef|it-sjef|it-leder|driftsleder|driftssjef|utviklingssjef|fabrikksjef/i },
  { id: 'assbutikk', fg: 'service', gr: 'neste', n: 'Assisterende butikksjef eller skiftleder', hv: 'En vanlig vei inn i ledelse, med ansvar for vakter, opplæring og drift.', krav: [['butikk', 'kokk'], ['l:opplaring'], ['l:vakt']], re: /assisterende (butikk|restaurant|avdelings)|ass\.? butikk|skiftleder|vaktleder|nestleder/i, ek: /helse|omsorg|barnevern/i },
  { id: 'salgsleder', fg: 'service', gr: 'side', n: 'Teamleder i salg eller kundeservice', hv: 'Du leder et team mot tydelige mål. Resultatene er lette å dokumentere.', krav: [['butikk'], ['l:opplaring'], ['l:personal']], re: /salgsleder|teamleder.{0,40}(kunde|salg)|kundeserviceleder|salgssjef/i },
  { id: 'butikksjef', fg: 'service', gr: 'sikte', n: 'Butikksjef, restaurantsjef eller hotelleder', hv: 'Ansvar for personal, resultat og daglig drift.', krav: [['butikk', 'kokk'], ['l:personal'], ['l:okonomi'], ['l:turnus']], re: /butikksjef|butikkleder|restaurantsjef|hotellsjef|hotelldirektør|kjøkkensjef|varehussjef/i, ek: /assisterende|ass\. /i },
  { id: 'forvaltning', fg: 'kontor', gr: 'neste', n: 'Seksjons- eller avdelingsleder i offentlig forvaltning', hv: 'Personalansvar i en fagseksjon med saksbehandling eller rådgivning.', krav: [['saksbehandling', 'radgiver'], ['master'], ['l:lederutd'], ['l:personal']], re: LEDERTITTEL, arb: /direktorat|etaten|departement|fylkeskommune|statens|statsforvalter|kartverk|domstol|politidistrikt|tilsyn/i },
  { id: 'okoleder', fg: 'kontor', gr: 'neste', n: 'Økonomi-, regnskaps- eller lønnsleder', hv: 'Faglig ledelse av et mindre team med faste frister og kontroll.', krav: [['okonomi'], ['l:okonomi'], ['l:fagansvar'], ['l:personal']], re: /økonomileder|regnskapsleder|regnskapssjef|lønnsleder|lønnssjef|økonomisjef/i },
  { id: 'hrleder', fg: 'kontor', gr: 'side', n: 'HR-rådgiver eller HR-leder', hv: 'Tett på ledelse uten selv å starte med personalansvar.', krav: [['hr', 'radgiver'], ['l:hms'], ['l:lederutd']], re: /(?<!\p{L})hr(?!\p{L}).{0,20}(rådgiver|leder|sjef|partner)|personalsjef|personalleder/iu },
  { id: 'direktor', fg: 'kontor', gr: 'sikte', n: 'Avdelingsdirektør eller kommunalsjef', hv: 'Strategisk ledelse, ofte av andre ledere.', krav: [['master'], ['l:personal'], ['l:okonomi'], ['l:lederutd']], re: /avdelingsdirektør|kommunalsjef|kommunedirektør|(?<!hotell)direktør/i },
];
export const VEI = Object.fromEntries(VEIER.map(v => [v.id, v]));
export const FAGFELT = { helse: 'Helse og sosial', skole: 'Skole og barnehage', teknikk: 'Teknikk, IT og bygg', service: 'Butikk, service og reiseliv', kontor: 'Kontor, økonomi og forvaltning' };
const FELTAV = { laerer: 'skole', barnehagelaerer: 'skole', skole: 'skole', spesped: 'skole', ingenior: 'teknikk', it: 'teknikk', bygg: 'teknikk', industri: 'teknikk', fagbrev_handverk: 'teknikk', transport: 'teknikk', butikk: 'service', kokk: 'service', renhold: 'service', kontor: 'kontor', okonomi: 'kontor', hr: 'kontor', jurist: 'kontor', saksbehandling: 'kontor', innkjop: 'kontor', kommunikasjonsfag: 'kontor' };
const FELLES = new Set(['master', 'veiledning', 'ledelse', 'prosjekt', 'forerkort', 'turnus', 'radgiver', 'koordinator', 'fagutvikling', 'beredskap', 'kultur', 'natur', 'politi']);
// Foreslår fagfelt ut fra kompetansen; brukeren kan velge et annet.
export function gjettFelt(profil) {
  const n = {}; for (const id of profil) if (!FELLES.has(id)) { const f = FELTAV[id] || 'helse'; n[f] = (n[f] || 0) + KOMP[id].v; }
  return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
}
export const veiTittel = t => VEIER.some(v => v.re.test(t));
// Hvilke veier hører en annonse til? Stillinger som krever en annen autorisasjon i tittelen, holdes utenfor.
export function veierFor(s) {
  const k = new Set([...s.kt, ...s.kb]);
  const utenfor = /kirurgi|økonomi|fysioterap|ergoterap|pleie og omsorg|hjemmetjeneste|hjemmesykepl|sykehjem|omsorgssenter|skolehelse/i.test(s.t + ' ' + s.a) || /politidistrikt|driftsservice/i.test(s.a);
  const helse = !/pedagogisk leder|barnehage|butikk|varehandel|kjøkken|renhold/i.test(s.t + ' ' + s.y)
    && !s.kt.some(id => ['sykepleier', 'lege', 'laerer', 'ingenior', 'jurist', 'politi', 'psykolog'].includes(id));
  // Lederstillinger i helse og sosial må ha faglig tilknytning, ikke bare et løsrevet ord i annonsen.
  const tilknyttet = ['sosialfag', 'vernepleier', 'barnevernspedagog', 'sosionom', 'sykepleier', 'helsefagarbeider', 'miljoterapi'].some(x => k.has(x)) || /helse|omsorg|sosial|barnevern|mestring|oppfølging|velferd|bufetat|psykisk|rus|(?<!\p{L})nav(?!\p{L})/iu.test(s.a + ' ' + s.y);
  return VEIER.filter(v => v.re.test(s.t) && (!v.arb || v.arb.test(s.a)) && (!v.felt || v.felt.some(f => k.has(f))) && (!v.tittelfelt || v.tittelfelt.some(f => s.kt.includes(f))) && !(v.ek && v.ek.test(s.t))
    && (v.fg || (helse && (!v.felt || (tilknyttet && !utenfor))))).map(v => v.id);
}
export const harKrav = (post, komp, leder) => post.some(x => x.startsWith('l:') ? leder.includes(x.slice(2)) : komp.includes(x));
export const kravNavn = post => post.map(x => x.startsWith('l:') ? LP[x.slice(2)].n : KOMP[x].n).join(' eller ');
export const finnLeder = t => LEDER.filter(l => l.re.test(t)).map(l => l.id);
