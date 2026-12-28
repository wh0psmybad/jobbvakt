# Jobbvakt

Henter nye norske stillingsannonser hver dag og viser dem på en mobilvennlig nettside. Alle kan bruke den.

- Velg fylke, så vises stillingene der først.
- Last opp CV-en, så graderes alle aktive stillinger etter relevans, med begrunnelse. Innenfor hver grad ligger nærmeste søknadsfrist øverst.
- Under **Karriere** vises veier til lederansvar i fem fagfelt, med aktive stillinger.

## Personvern

Fylke, fagfelt, kompetanse, lagrede stillinger og plan lagres bare i nettleseren til den som bruker siden. CV-en leses på enheten og sendes ikke noe sted. Prosjektet inneholder bare stillingsannonser og kode. Kontaktpersoner i annonsene lagres ikke.

Legg aldri en CV eller profilfil i prosjektet.

## Tidspunkter

| Kjøring (norsk tid) | Hva skjer |
|---|---|
| 23.13 | Henter dagens annonser og sender varsel. Normalt klart til 23.30 |
| 06.47 og 14.47 | Nye annonser inn, inaktive annonser ut. Sender kveldsvarselet hvis det uteble |

GitHub garanterer ikke eksakt starttid. Annonser som publiseres etter kveldskjøringen, kommer med neste dag og merkes med publiseringsdato.

## Kilder

- **NAV Arbeidsplassen**: NAVs åpne stillingsstrøm. Siden bruker NAVs offentlige testnøkkel, som kan byttes uten varsel; den hentes på nytt ved hver kjøring. For stabil drift: be om egen nøkkel på nav.team.arbeidsplassen@nav.no og lagre den som hemmeligheten `NAV_TOKEN` (Settings, Secrets and variables, Actions).
- **Jobbnorge**: åpent grensesnitt.
- **Webcruiter**: bare annonser som deles med NAV.
- **FINN**: ikke med. FINN krever skriftlig tillatelse for automatisk innhenting.

## Oppsett av egen kopi

Lag et offentlig prosjekt med disse filene, velg **GitHub Actions** under Settings, Pages, og kjør **Daglig jobbsøk** under Actions. Kveldsvarselet kommer som en sak (issue) til eieren. Variablene `FYLKE` og `PROFIL` kan gjøre varselet mer personlig, men da blir valget synlig for alle.

## Tilpasning

Kompetanser og søkeord ligger i `docs/match.js`, karriereveier i `docs/veier.js`. Tidspunkter ligger i `.github/workflows/daglig.yml`.
