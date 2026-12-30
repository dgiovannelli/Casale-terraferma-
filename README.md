# Terraferma

Manuale architettonico e operativo di costruzione, versione 0.1. Sito statico Astro, in italiano.

## Lavorare al sito

```sh
npm ci
npm run dev
npm run build
npm run check
```

La configurazione segue il nome del repository GitHub (anche in caso di rinomina). Il sito di sviluppo risponde sotto il percorso base indicato da Astro.

### Aggiornare i contenuti

- `src/data/project.yaml`: macroaree, cronoprogramma relativo e schede. Ogni scheda ha un codice stabile, zone, stato, intento, indicazioni e decisioni aperte. Le chiavi facoltative `material`, `swatch`, `image` e `links` consentono di aggiungere specifiche e link a prodotti verificati.
- `public/images/`: sole immagini selezionate e pubblicabili. Usare didascalie che distinguano studi estetici e tavole validate.
- `src/pages/progetto.astro`: progetto generale e principi architettonici.

Per cambiare le date relative, modificare `start` e `end` (mesi 1–12, estremi inclusi). Le barre navigano alla macroarea corrispondente. Non trattare la sequenza indicativa come cronoprogramma esecutivo.

### Stati e revisione

- **Indirizzo condiviso**: preferenza architettonica da tradurre in specifica.
- **Da validare**: richiede verifica tecnica.
- **Da decidere**: decisione aperta.
- **Approvato**: scelta formalmente confermata.
- **Superato**: scheda archiviata, non applicabile.

Mantenere gli ID stabili. Aggiornare la data di revisione in `project.yaml` con ogni gruppo di modifiche. Usare un branch e una pull request per ogni aggiornamento: controllare i contenuti, la build, la navigazione e le immagini prima del merge. Gli elaborati esecutivi validati e le indicazioni della direzione lavori hanno precedenza.

### Pubblicazione

Il repository contiene soltanto contenuti destinati alla consultazione pubblica. Il workflow di verifica gira sulle pull request; quello Pages può essere avviato manualmente dopo la configurazione di GitHub Pages come origine GitHub Actions. È predisposto anche per gli aggiornamenti di `main`.

Non caricare documenti riservati, dati personali o elaborati non destinati alla pubblicazione, anche sui branch: il repository è pubblico.

### Immagini

I tre riferimenti di studio provengono dai materiali del progetto già disponibili: vista esterna del casale, cucina materica e studio del giardino. Sono copie JPEG ottimizzate degli originali; nessun render è stato generato per questa versione. Sono studi indicativi, non elaborati esecutivi. Le tavole tecniche e i link dei prodotti specifici verranno integrati dopo la selezione delle versioni pubblicabili.
