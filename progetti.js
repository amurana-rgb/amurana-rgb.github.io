// ===== MODIFICA SOLO QUESTO FILE =====
// Tutto quello che scrivi qui sarà PUBBLICO: non inserire progetti riservati.
//
// Il sito è in due lingue. I testi si scrivono così: { en: "testo inglese", it: "testo italiano" }.
// Un testo uguale nelle due lingue (nomi, tecnologie) si scrive una volta sola: "ArkaMail".

const SITO = {
  marchio: "IMASoft",
  firma: "by arkantos84",
  // Le parole tra *asterischi* vengono evidenziate con l'effetto luce
  titolo: {
    en: "*Tailor-made* software for school and work.",
    it: "Software *su misura* per la scuola e il lavoro.",
  },
  sottotitolo: {
    en: "Desktop apps, management software and web platforms designed to be simple, reliable and modern.",
    it: "Applicazioni desktop, gestionali e piattaforme web progettate per essere semplici, affidabili e moderne.",
  },
  introProdotti: {
    en: "Software designed and developed in-house, from the desktop to the school network.",
    it: "Software progettati e sviluppati internamente, dalla scrivania alla rete della scuola.",
  },
  github: "https://github.com/amurana-rgb",
};

// Ogni prodotto è un blocco { ... }. Campi:
//   stato:        etichetta in alto, es. "Demo in arrivo", "In sviluppo", "Demo disponibile"
//   logo:         immagine nella cartella del sito, es. "immagini/arkamail.png" ("" = prime due lettere del nome)
//   piattaforme:  usate per il contatore in alto
//   tag:          tecnologie, usate anche per il contatore
//   download:     pagina di download del prodotto, es. "arkamail.html" ("" = nessun pulsante). Il link al file sta in quella
//                 pagina: carica la demo in una Release del repository del sito e usa il link con il nome della Release
//                 (non "latest": con più prodotti punterebbe alla demo sbagliata)
//   notaDownload: la demo in una frase, mostrata sotto il pulsante
//   sito:         link a una pagina web del prodotto ("" = nessun pulsante)
const PROGETTI = [
  {
    nome: "ArkaMail",
    sottotitolo: { en: "Desktop email client for Windows and Mac", it: "Client email desktop per Windows e Mac" },
    descrizione: {
      en: "Mail, calendar, contacts and tasks in a single app with a clean, modern interface.",
      it: "Posta, calendario, contatti e attività in un'unica app dall'interfaccia pulita e moderna.",
    },
    punti: [
      { en: "Multiple accounts with a unified inbox, Gmail and Microsoft 365 included", it: "Più account con posta in arrivo unificata, Gmail e Microsoft 365 inclusi" },
      { en: "OpenPGP and S/MIME encryption", it: "Crittografia OpenPGP e S/MIME" },
      { en: "AI assistant to proofread, summarise and translate emails, also free on your own PC", it: "Assistente AI per correggere, riassumere e tradurre le email, anche gratis sul tuo PC" },
      { en: "Lite version for older Macs", it: "Versione Lite per i Mac più vecchi" },
    ],
    tag: ["Electron", "TypeScript"],
    piattaforme: ["Windows", "macOS"],
    stato: { en: "Demo available", it: "Demo disponibile" },
    logo: "immagini/arkamail.png",
    download: "arkamail.html",
    notaDownload: {
      en: "Demo for Windows: 15 days free with your own mail and calendar.",
      it: "Demo per Windows: 15 giorni gratis con la tua posta e il tuo calendario.",
    },
    sito: "https://amurana-rgb.github.io/arkamail/",
  },
  {
    nome: "ArkaLib",
    sottotitolo: { en: "Library management software", it: "Software per la gestione della biblioteca" },
    descrizione: {
      en: "A central server and apps for each workstation: the whole library managed over the network.",
      it: "Un server centrale e le app per le postazioni: tutta la biblioteca gestita in rete.",
    },
    punti: [
      { en: "Loans and reservation queue", it: "Prestiti e coda delle prenotazioni" },
      { en: "Reader records with online registration and CSV import", it: "Anagrafica dei lettori con iscrizione online e importazione CSV" },
      { en: "Sections, data backup and restore", it: "Sezioni, salvataggio e ripristino dei dati" },
    ],
    tag: [".NET", "C#", "SQLite"],
    piattaforme: ["Windows"],
    stato: { en: "Demo coming soon", it: "Demo in arrivo" },
    logo: "immagini/arkalib.png",
    download: "",
    sito: "",
  },
  {
    nome: "ArkaSchool",
    sottotitolo: { en: "The complete electronic register for schools", it: "Il registro elettronico completo per le scuole" },
    descrizione: {
      en: "Web portal, Android app and management software for the school office and administration.",
      it: "Portale web, app Android e gestionale per segreteria e amministrazione.",
    },
    punti: [
      { en: "Web portal", it: "Portale web" },
      { en: "Android app", it: "App Android" },
      { en: "Management software for office and administration", it: "Gestionale per segreteria e amministrazione" },
    ],
    tag: ["TypeScript"],
    piattaforme: ["Web", "Android"],
    stato: { en: "In development", it: "In sviluppo" },
    logo: "immagini/registro.svg",
    download: "",
    sito: "",
  },
];
