// Karriereveier og byggeklosser for lederrollen. Brukes av nettsiden og av den daglige innhentingen.
// Innholdet er generelt for helse- og sosialfeltet; personlige råd ligger bare i brukerens egen profilfil.
import { KOMP } from './match.js';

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
];
export const VEI = Object.fromEntries(VEIER.map(v => [v.id, v]));
export const veiTittel = t => VEIER.some(v => v.re.test(t));
// Hvilke veier hører en annonse til? Stillinger som krever en annen autorisasjon i tittelen, holdes utenfor.
export function veierFor(s) {
  const k = new Set([...s.kt, ...s.kb]);
  if (/pedagogisk leder|barnehage|butikk|varehandel|kjøkken|renhold/i.test(s.t + ' ' + s.y)) return [];
  if (s.kt.some(id => ['sykepleier', 'lege', 'laerer', 'ingenior', 'jurist', 'politi', 'psykolog'].includes(id))) return [];
  return VEIER.filter(v => v.re.test(s.t) && (!v.arb || v.arb.test(s.a)) && (!v.felt || v.felt.some(f => k.has(f))) && !(v.ek && v.ek.test(s.t))).map(v => v.id);
}
export const harKrav = (post, komp, leder) => post.some(x => x.startsWith('l:') ? leder.includes(x.slice(2)) : komp.includes(x));
export const kravNavn = post => post.map(x => x.startsWith('l:') ? LP[x.slice(2)].n : KOMP[x].n).join(' eller ');
export const finnLeder = t => LEDER.filter(l => l.re.test(t)).map(l => l.id);
