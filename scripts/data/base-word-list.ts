/**
 * Curated base vocabulary list for A1/A2 Italian learners.
 *
 * This is NOT a scrape or reproduction of any single proprietary frequency
 * corpus. It is an original compilation assembled from common knowledge of
 * everyday Italian vocabulary, ordered so that function words and the most
 * useful verbs come first, followed by everyday nouns/adjectives grouped by
 * topic. The order approximates real-world frequency for beginners but is
 * not a scientific corpus count. See README.md for details.
 *
 * `generate-words.ts` assigns `rank` as the 1-based position of each word
 * after de-duplication, so the arrays below only need to be *roughly*
 * ordered from "most essential" to "less essential". Several concepts that
 * are distinct in the array below map onto the same Italian word (e.g.
 * "noi" for both nosotros/nosotras, or "nipote" covering both grandchild
 * and niece/nephew) - the final `Set` naturally collapses those.
 */

const articoliPronomi = [
  "il", "la", "i", "le", "un", "una", "dei", "delle",
  "io", "tu", "lui", "lei", "Lei", "noi", "voi",
  "loro", "mi", "ti", "si", "lo", "gli", "li", "ci",
  "vi", "mio", "tuo", "suo", "nostro", "vostro",
  "questo", "questa", "quello", "quella",
  "che", "chi", "quale", "cui", "qualcosa", "qualcuno", "niente", "nessuno",
  "qualche", "tutto", "tutti", "ogni", "altro", "altra", "stesso",
];

const verbi = [
  "essere", "stare", "avere", "fare", "potere", "dire", "andare", "vedere", "dare",
  "sapere", "volere", "arrivare", "passare", "dovere", "mettere", "sembrare",
  "restare", "credere", "parlare", "portare", "lasciare", "seguire", "trovare",
  "chiamare", "venire", "pensare", "uscire", "tornare", "prendere", "conoscere",
  "vivere", "sentire", "provare", "guardare", "contare", "iniziare", "aspettare",
  "cercare", "esistere", "entrare", "lavorare", "scrivere", "perdere", "produrre",
  "succedere", "capire", "chiedere", "ricordare", "finire", "permettere",
  "apparire", "ottenere", "cominciare", "servire", "prelevare", "necessitare",
  "mantenere", "risultare", "leggere", "cadere", "cambiare", "presentare", "creare",
  "aprire", "considerare", "udire", "terminare", "trasformare", "vincere", "formare",
  "portare", "partire", "morire", "accettare", "realizzare", "supporre", "comprendere",
  "riuscire", "spiegare", "domandare", "toccare", "riconoscere", "studiare",
  "raggiungere", "nascere", "dirigere", "correre", "utilizzare", "pagare", "aiutare",
  "piacere", "giocare", "ascoltare", "compiere", "offrire", "scoprire",
  "alzarsi", "ricordarsi", "dimenticare", "imparare", "insegnare", "comprare",
  "vendere", "mangiare", "bere", "dormire", "svegliarsi", "cucinare", "pulire",
  "lavare", "aprire", "chiudere", "salire", "scendere", "entrare", "uscire",
  "camminare", "correre", "nuotare", "viaggiare", "volare", "guidare", "guidare",
  "montare", "andare", "saltare", "ballare", "cantare", "dipingere", "disegnare",
  "costruire", "rompere", "sistemare", "riparare", "tagliare", "muovere",
  "collocare", "conservare", "incontrarsi", "riunirsi", "sposarsi", "innamorarsi",
  "nascere", "crescere", "invecchiare", "morire", "ridere", "piangere", "sorridere",
  "gridare", "sussurrare", "tacere", "rispondere", "domandare", "rispondere",
  "invitare", "visitare", "regalare", "prestare", "restituire", "incassare",
  "risparmiare", "spendere", "costare", "valere", "misurare", "pesare", "riempire",
  "svuotare", "mescolare", "provare", "odorare", "toccare", "afferrare", "mollare",
  "spingere", "tirare", "lanciare", "catturare", "scegliere", "decidere", "pianificare",
  "organizzare", "preparare", "controllare", "verificare", "confermare", "cancellare",
  "prenotare", "affittare", "trasferirsi", "installare", "collegare", "spegnere",
  "accendere", "caricare", "scaricare", "stampare", "registrare", "filmare",
];

const numeri = [
  "zero", "uno", "due", "tre", "quattro", "cinque", "sei", "sette", "otto",
  "nove", "dieci", "undici", "dodici", "tredici", "quattordici", "quindici", "sedici",
  "diciassette", "diciotto", "diciannove", "venti", "trenta", "quaranta",
  "cinquanta", "sessanta", "settanta", "ottanta", "novanta", "cento",
  "duecento", "cinquecento", "mille", "milione", "primo", "secondo",
  "terzo", "ultimo", "mezzo", "doppio", "triplo", "paio", "dozzina",
];

const interrogativi = [
  "che cosa", "chi", "quale", "come", "quando", "dove", "perché", "quanto",
  "quanta", "quanti", "quante", "dove",
];

const preposizioniCongiunzioni = [
  "a", "di", "in", "con", "per", "senza", "su", "tra", "fino a",
  "da", "durante", "secondo", "contro", "verso", "sotto", "davanti a", "dietro",
  "e", "o", "ma", "perché", "se", "anche se", "quando", "mentre",
  "come", "dunque", "allora", "anche", "nemmeno", "inoltre", "ma",
];

const avverbiTempo = [
  "oggi", "ieri", "domani", "ora", "poi", "dopo", "prima", "sempre",
  "mai", "ancora", "già", "presto", "tardi", "presto", "qui", "lì",
  "lì", "là", "vicino", "lontano", "sopra", "sotto", "dentro", "fuori",
  "avanti", "indietro", "bene", "male", "molto", "molto", "poco", "abbastanza",
  "troppo", "più", "meno", "quasi", "solo", "solamente", "anche",
  "forse", "forse", "sicuramente", "davvero", "veramente",
  "generalmente", "normalmente", "attualmente", "finalmente", "primo",
  "secondo", "rapido", "rapidamente", "piano", "lentamente", "insieme",
  "a parte", "sopra", "sotto", "intorno", "di fronte", "dietro", "così",
];

const tempoCalendario = [
  "giorno", "settimana", "mese", "anno", "ora", "minuto", "secondo", "momento",
  "mattina", "pomeriggio", "notte", "mezzogiorno", "mezzanotte", "fine settimana",
  "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica",
  "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto",
  "settembre", "ottobre", "novembre", "dicembre", "primavera", "estate",
  "autunno", "inverno", "stagione", "data", "calendario", "compleanno",
  "vacanze", "festivo", "festa", "orologio",
];

const famiglia = [
  "famiglia", "padre", "madre", "papà", "mamma", "figlio", "figlia", "fratello",
  "sorella", "nonno", "nonna", "nipote", "nipote", "zio", "zia", "cugino",
  "cugina", "nipote", "nipote", "marito", "moglie", "marito", "moglie",
  "fidanzato", "fidanzata", "compagno", "amico", "amica", "vicino", "vicina",
  "bebè", "bambino", "bambina", "adulto", "adolescente", "gemello", "suocero",
  "suocera", "cognato", "cognata", "nome", "cognome",
];

const corpoSalute = [
  "corpo", "testa", "viso", "occhio", "naso", "bocca", "orecchio", "dente",
  "capelli", "collo", "spalla", "braccio", "mano", "dito", "petto", "schiena",
  "stomaco", "gamba", "ginocchio", "piede", "pelle", "cuore", "sangue",
  "osso", "salute", "malattia", "dolore", "febbre", "influenza", "raffreddore",
  "medico", "dottore", "dottoressa", "infermiere", "infermiera", "ospedale",
  "farmacia", "medicina", "pastiglia", "ricetta", "appuntamento", "sintomo",
  "stanco", "malato", "sano", "forte", "debole",
];

const ciboBevande = [
  "cibo", "bevanda", "colazione", "pranzo", "cena", "merenda", "piatto",
  "pane", "riso", "pasta", "carne", "pollo", "pesce", "uovo", "formaggio",
  "latte", "burro", "olio", "sale", "zucchero", "frutta", "mela",
  "banana", "arancia", "limone", "uva", "fragola", "verdura", "pomodoro",
  "patata", "patata", "cipolla", "aglio", "lattuga", "carota", "zuppa",
  "insalata", "dolce", "torta", "gelato", "cioccolato", "caffè", "tè",
  "acqua", "succo", "succo", "vino", "birra", "ristorante", "cucina",
  "cuoco", "cameriere", "tavolo", "sedia", "bicchiere", "tazza", "piatto",
  "cucchiaio", "forchetta", "coltello", "tovagliolo", "menu", "conto",
  "mancia", "ricetta", "ingrediente", "sapore", "dolce", "salato", "amaro",
  "piccante",
];

const casaAbitazione = [
  "casa", "casa", "appartamento", "appartamento", "stanza", "stanza",
  "camera da letto", "cucina", "bagno", "salotto", "soggiorno", "sala da pranzo", "giardino",
  "garage", "porta", "finestra", "parete", "tetto", "pavimento", "scala",
  "letto", "divano", "armadio", "scaffale", "specchio", "lampada", "tappeto",
  "tenda", "chiave", "serratura", "elettrodomestico", "frigorifero",
  "lavatrice", "microonde", "televisore", "aria condizionata",
  "riscaldamento", "mobili", "decorazione", "affitto", "quartiere",
  "edificio", "piano", "piano", "balcone", "terrazza", "cortile", "muro",
];

const cittaLuoghi = [
  "città", "paese", "paese", "via", "viale", "piazza", "parco",
  "quartiere", "centro", "mercato", "negozio", "supermercato", "banca",
  "posta", "scuola", "scuola", "università", "biblioteca", "museo",
  "chiesa", "ospedale", "stazione", "aeroporto", "porto", "ponte",
  "angolo", "marciapiede", "semaforo", "edificio", "ufficio", "fabbrica",
  "hotel", "cinema", "teatro", "stadio", "palestra", "piscina", "spiaggia",
  "montagna", "fiume", "lago", "mare", "bosco", "campo", "isola", "deserto",
  "capitale", "frontiera", "mappa", "indirizzo",
];

const trasporti = [
  "macchina", "macchina", "auto", "autobus", "autobus", "treno", "metropolitana", "aereo",
  "nave", "bicicletta", "moto", "motocicletta", "taxi", "camion",
  "trasporto", "biglietto", "biglietto", "biglietto", "viaggio", "volo", "valigia",
  "bagaglio", "passaporto", "visto", "autista", "pilota", "strada",
  "sentiero", "percorso", "traffico", "benzina", "fermata", "binario", "sedile",
  "cintura", "velocità", "distanza",
];

const abbigliamentoAccessori = [
  "vestiti", "camicia", "maglietta", "pantaloni", "vestito", "gonna", "giacca",
  "cappotto", "maglione", "maglione", "scarpa", "scarpa da ginnastica", "stivale", "calzino",
  "cappello", "berretto", "sciarpa", "guanto", "cintura", "borsa", "zaino",
  "portafoglio", "orologio", "anello", "collana", "braccialetto", "occhiali", "ombrello",
  "pigiama", "abito", "cravatta", "taglia", "colore", "moda", "tessuto",
];

const lavoroScuola = [
  "lavoro", "impiego", "ufficio", "azienda", "capo", "capo", "dipendente",
  "dipendente", "collega", "collega", "riunione", "progetto", "stipendio",
  "stipendio", "colloquio", "curriculum", "carriera", "professione",
  "professore", "professoressa", "maestro", "maestra", "studente", "alunno",
  "alunna", "classe", "corso", "lezione", "compito", "esame", "voto",
  "libro", "quaderno", "matita", "penna", "carta", "lavagna",
  "zaino", "scrivania", "aula", "orario", "materia", "matematica",
  "storia", "scienza", "lingua", "lingua", "vacanze", "rapporto",
  "documento", "email", "riunione", "cliente", "affare",
  "soldi", "prezzo", "fattura", "tassa", "contratto",
];

const tecnologiaComunicazione = [
  "telefono", "cellulare", "cellulare", "computer", "computer", "internet",
  "posta", "messaggio", "applicazione", "programma", "schermo", "tastiera",
  "mouse", "fotocamera", "foto", "fotografia", "video", "musica", "canzone",
  "film", "serie", "notizia", "giornale", "rivista", "radio",
  "televisione", "social network", "password", "file", "cartella",
  "batteria", "caricabatterie", "internet", "wifi", "segnale", "chiamata",
];

const naturaClima = [
  "sole", "luna", "stella", "cielo", "nuvola", "pioggia", "vento", "neve",
  "temporale", "clima", "tempo", "temperatura", "caldo", "freddo", "ghiaccio",
  "albero", "fiore", "pianta", "erba", "foglia", "frutta", "seme",
  "animale", "cane", "gatto", "uccello", "pesce", "cavallo", "mucca", "maiale",
  "gallina", "pecora", "leone", "tigre", "elefante", "scimmia", "orso", "lupo",
  "coniglio", "topo", "serpente", "insetto", "ape", "farfalla", "ragno",
  "natura", "ambiente", "pianeta", "terra", "aria", "fuoco",
  "acqua", "pietra", "sabbia", "roccia",
];

const emozioniPersonalita = [
  "felice", "triste", "contento", "arrabbiato", "arrabbiato", "stanco",
  "nervoso", "tranquillo", "preoccupato", "sorpreso", "spaventato",
  "emozionato", "annoiato", "orgoglioso", "imbarazzato", "geloso",
  "curioso", "confuso", "sicuro", "insicuro", "amore", "odio", "paura",
  "gioia", "tristezza", "rabbia", "sorpresa", "speranza", "fiducia",
  "gentile", "simpatico", "antipatico", "generoso", "egoista", "onesto",
  "sincero", "paziente", "impaziente", "timido", "coraggioso", "intelligente",
  "sciocco", "sveglio", "responsabile", "laborioso", "pigro", "pigro",
  "creativo", "buffo", "serio", "educato", "maleducato", "ottimista",
  "pessimista",
];

const aggettiviGenerali = [
  "buono", "cattivo", "grande", "piccolo", "nuovo", "vecchio", "giovane",
  "alto", "basso", "lungo", "corto", "largo", "stretto", "grasso",
  "magro", "facile", "difficile", "importante", "necessario", "possibile",
  "impossibile", "diverso", "uguale", "differente", "stesso", "certo",
  "falso", "vero", "corretto", "scorretto", "chiaro", "scuro",
  "pulito", "sporco", "pieno", "vuoto", "aperto", "chiuso", "caro",
  "economico", "ricco", "povero", "pubblico", "privato", "libero", "occupato",
  "sicuro", "pericoloso", "comodo", "scomodo", "moderno", "antico",
  "rapido", "lento", "forte", "debole", "duro", "morbido", "pesante",
  "leggero", "profondo", "superficiale", "dritto", "curvo", "rotondo",
  "quadrato", "piatto", "liscio", "ruvido", "caldo", "freddo", "tiepido",
  "umido", "secco", "rumoroso", "silenzioso", "carino", "brutto", "bello",
  "bello", "elegante", "semplice", "complicato", "utile", "inutile",
  "possibile", "principale", "seguente", "precedente", "attuale", "recente",
  "finale", "totale", "generale", "speciale", "normale", "strano", "raro",
  "unico", "proprio", "intero", "completo", "vuoto",
];

const colori = [
  "rosso", "blu", "verde", "giallo", "arancione", "viola", "viola",
  "rosa", "bianco", "nero", "grigio", "marrone", "dorato", "argentato",
  "chiaro", "scuro",
];

const sportTempoLibero = [
  "sport", "calcio", "basket", "tennis", "nuoto", "ciclismo",
  "correre", "palestra", "squadra", "partita", "gioco", "giocatore",
  "allenatore", "campionato", "palla", "pallone", "medaglia", "premio",
  "passione", "hobby", "passatempo", "lettura", "musica", "arte", "pittura",
  "ballo", "canzone", "strumento", "chitarra", "piano", "festa",
  "celebrazione", "regalo", "invito", "sorpresa", "vacanze",
  "gita", "avventura", "riposo", "divertimento", "risata", "scherzo",
];

const societaAstratto = [
  "vita", "mondo", "società", "gente", "persona", "persone", "governo",
  "paese", "nazione", "cultura", "storia", "tradizione", "abitudine",
  "idea", "opinione", "problema", "soluzione", "domanda", "risposta",
  "ragione", "motivo", "causa", "effetto", "risultato", "cambiamento", "futuro",
  "passato", "presente", "realtà", "verità", "bugia", "situazione",
  "condizione", "possibilità", "opportunità", "esperienza", "conoscenza",
  "informazione", "comunicazione", "relazione", "differenza", "somiglianza",
  "quantità", "numero", "parte", "gruppo", "insieme", "sistema", "processo",
  "livello", "tipo", "classe", "forma", "modo", "modo", "esempio", "caso",
  "punto", "linea", "spazio", "luogo", "posto", "zona", "area",
  "religione", "politica", "economia", "legge", "diritto", "libertà",
  "pace", "guerra", "sicurezza", "giustizia", "salute", "istruzione",
];

const coseComuni = [
  "cosa", "oggetto", "cosa", "scatola", "borsa", "bottiglia", "lattina", "barattolo",
  "carta", "cartone", "plastica", "legno", "metallo", "vetro", "vetro",
  "gomma", "corda", "cavo", "attrezzo", "macchina", "apparecchio",
  "prodotto", "materiale", "pezzo", "modello", "marca", "dimensione", "peso",
  "misura", "quantità", "qualità", "campione", "pacco", "regalo",
];

export const BASE_WORD_LIST: readonly string[] = Array.from(
  new Set(
    [
      ...articoliPronomi,
      ...interrogativi,
      ...verbi,
      ...numeri,
      ...preposizioniCongiunzioni,
      ...avverbiTempo,
      ...tempoCalendario,
      ...famiglia,
      ...aggettiviGenerali,
      ...colori,
      ...corpoSalute,
      ...ciboBevande,
      ...casaAbitazione,
      ...cittaLuoghi,
      ...trasporti,
      ...abbigliamentoAccessori,
      ...lavoroScuola,
      ...tecnologiaComunicazione,
      ...naturaClima,
      ...emozioniPersonalita,
      ...sportTempoLibero,
      ...societaAstratto,
      ...coseComuni,
    ].map((w) => w.trim()),
  ),
);
