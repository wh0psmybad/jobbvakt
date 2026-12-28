# Jobbvakt

Henter nye stillingsannonser hver dag, viser dem på en mobilvennlig nettside med Troms først, og sender et kveldsvarsel. Kjører på GitHub, uten Claude og uten egen maskin.

## Oppsett (én gang, helst på en datamaskin)

1. Logg inn på github.com. Velg **New repository**, navn `jobbvakt`, **Public**, og **Create repository**. (Gratis GitHub-kontoer kan bare publisere nettsider fra offentlige prosjekter.)
2. Pakk ut zip-filen. På prosjektsiden: **uploading an existing file**, dra inn *innholdet* i mappen `jobbvakt`, og trykk **Commit changes**.
   Mappen `.github` må være med. På Mac vises den i Finder med Cmd + Shift + punktum. Mangler den etterpå: **Add file, Create new file**, skriv `.github/workflows/daglig.yml` som navn og lim inn innholdet fra filen.
3. **Settings, Pages**: sett **Source** til **GitHub Actions**.
4. **Actions, Daglig jobbsøk, Run workflow**. Første kjøring tar noen minutter.
5. Åpne `https://DITT-BRUKERNAVN.github.io/jobbvakt/` på mobilen, og legg siden til på Hjem-skjermen fra nettleserens meny.
6. Last opp CV-en eller karriereprofilen under **Meg** på mobilen.

Varsel på mobilen: installer GitHub-appen, logg inn og slå på push-varsler for tildelinger (assignments). Kveldsvarselet kommer som en sak (issue) tildelt deg, og på e-post etter innstillingene dine i GitHub.

## Karrieredelen

**Karriere** viser byggeklosser for lederrollen, karriereveier og aktive lederstillinger i hele landet. Første kjøring henter lederstillinger fra de siste 45 dagene.

Har du en personlig karriereprofil (`.json`), laster du den opp under **Meg** på mobilen. Den lagres bare der. Legg den aldri i prosjektet, som er offentlig.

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

## Personvern

CV-en leses i nettleseren og sendes ikke noe sted. Bare kompetanselisten lagres, lokalt på enheten. Prosjektet og nettsiden er offentlige, men inneholder bare stillingsannonser. Legg aldri CV-en i prosjektet. Kontaktpersoner i annonsene lagres ikke.

Setter du variabelen `PROFIL`, blir kompetanselisten brukt i kveldsvarselet, og utvalget blir synlig i det offentlige prosjektet.

## Tilpasning

Kompetanser og søkeord ligger i `docs/match.js`, karriereveier i `docs/veier.js`. Tidspunkter ligger i `.github/workflows/daglig.yml`.
