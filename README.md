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

Il master operativo privato su Drive è la fonte per macroaree, scelte e cronoprogramma. Per una revisione, leggere le tre tab Progetto, Scelte, Gantt dalla riga 5 (intestazioni incluse), salvare temporaneamente fuori dal repository un JSON con le rispettive matrici di righe e lanciare `node scripts/sync-master.mjs /percorso/privato.json AAAA-MM-GG [versione]`. Il file sorgente non deve essere committato. Il comando rispetta il campo Pubblica e ricostruisce solo i campi pubblici esplicitamente previsti. Controllare il diff prima di pubblicare: il filtro non sostituisce la revisione editoriale. Le pagine generali e gli elaborati selezionati si aggiornano a parte: la tab Documenti è un indice privato, mai importato automaticamente.

Ogni fase del Gantt ha un ID stabile, macroarea, titolo, mese iniziale e durata intera, stato e avanzamento opzionale (0–100). Il mese finale è inclusivo. Una macroarea può avere fasi disgiunte o sovrapposte, rappresentate con lo stesso colore; il grafico si estende oltre 12 mesi se necessario. Le barre navigano alla macroarea. Il cronoprogramma rimane indicativo fino alla validazione della direzione lavori.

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
