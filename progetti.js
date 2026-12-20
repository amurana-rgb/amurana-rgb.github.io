// ===== MODIFICA SOLO QUESTO FILE =====
// Tutto quello che scrivi qui sarà PUBBLICO: non inserire progetti riservati.

const SITO = {
  marchio: "IMASoft",
  firma: "by arkantos84",
  // Le parole tra *asterischi* vengono evidenziate con l'effetto luce
  titolo: "Software *su misura* per la scuola e il lavoro.",
  sottotitolo: "Applicazioni desktop, gestionali e piattaforme web progettate per essere semplici, affidabili e moderne.",
  introProdotti: "Software progettati e sviluppati internamente, dalla scrivania alla rete della scuola.",
  github: "https://github.com/amurana-rgb",
};

// Ogni prodotto è un blocco { ... }. Campi:
//   stato:       etichetta in alto, es. "Demo in arrivo", "In sviluppo", "Disponibile"
//   logo:        immagine nella cartella del sito, es. "immagini/arkamail.png" ("" = prime due lettere del nome)
//   piattaforme: usate per il contatore in alto
//   tag:         tecnologie, usate anche per il contatore
//   download:    lascia "" finché non c'è una demo. Poi caricala nelle Releases del repository del sito e scrivi:
//                "https://github.com/amurana-rgb/amurana-rgb.github.io/releases/latest/download/NomeFile.zip"
//   sito:        link a una pagina web del prodotto ("" = nessun pulsante)
const PROGETTI = [
  {
    nome: "ArkaMail",
    sottotitolo: "Client email desktop per Windows e Mac",
    descrizione: "Posta, calendario, contatti e attività in un'unica app dall'interfaccia pulita e moderna.",
    punti: [
      "Più account con posta in arrivo unificata, Gmail e Microsoft 365 inclusi",
      "Crittografia OpenPGP e S/MIME",
      "Assistente AI per correggere, riassumere e tradurre le email",
      "Versione Lite per i Mac più vecchi",
    ],
    tag: ["Electron", "TypeScript"],
    piattaforme: ["Windows", "macOS"],
    stato: "Demo in arrivo",
    logo: "immagini/arkamail.png",
    download: "",
    sito: "https://amurana-rgb.github.io/arkamail/",
  },
  {
    nome: "ArkaLib",
    sottotitolo: "Software per la gestione della biblioteca",
    descrizione: "Un server centrale e le app per le postazioni: tutta la biblioteca gestita in rete.",
    punti: [
      "Prestiti e coda delle prenotazioni",
      "Anagrafica dei lettori con iscrizione online e importazione CSV",
      "Sezioni, certificati, salvataggio e ripristino dei dati",
    ],
    tag: [".NET", "C#", "SQLite"],
    piattaforme: ["Windows"],
    stato: "Demo in arrivo",
    logo: "immagini/arkalib.png",
    download: "",
    sito: "",
  },
  {
    nome: "Registro elettronico",
    sottotitolo: "La piattaforma completa per le scuole",
    descrizione: "Portale web, app Android e gestionale per segreteria e amministrazione.",
    punti: [
      "Portale web",
      "App Android",
      "Gestionale per segreteria e amministrazione",
    ],
    tag: ["TypeScript"],
    piattaforme: ["Web", "Android"],
    stato: "In sviluppo",
    logo: "immagini/registro.svg",
    download: "",
    sito: "",
  },
];
