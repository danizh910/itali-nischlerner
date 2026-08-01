import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Pattern } from "../src/lib/types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Lives under public/ so the file is servable at /data/patterns.json and
// cacheable by the service worker.
const OUTPUT_PATH = path.resolve(__dirname, "../public/data/patterns.json");

/**
 * The 10 patterns are small and fully hand-authored (unlike the word list,
 * they don't need batching/resume support). Each slot option's German
 * translation is chosen so it stays grammatical once substituted into
 * template_de, even when the Italian slot is a verb form (infinitive /
 * gerund) — e.g. "Sto {{gerundio}}" pairs with a German present-tense verb
 * rather than a literal gerund translation. The "c'è / ci sono" pattern
 * folds the (number-dependent) verb into each option instead of the shared
 * template, since Italian - unlike Spanish "hay" - doesn't have a single
 * invariant existential verb form.
 */
const PATTERNS: Pattern[] = [
  {
    id: "voglio-inf",
    name: "Voglio + Infinito",
    template_es: "Voglio {{verbo}}.",
    template_de: "Ich möchte {{verbo}}.",
    slots: [
      {
        key: "verbo",
        options: [
          { es: "mangiare", de: "essen" },
          { es: "dormire", de: "schlafen" },
          { es: "viaggiare", de: "reisen" },
          { es: "imparare l'italiano", de: "Italienisch lernen" },
          { es: "ballare", de: "tanzen" },
          { es: "riposare", de: "mich ausruhen" },
          { es: "lavorare", de: "arbeiten" },
          { es: "leggere un libro", de: "ein Buch lesen" },
        ],
      },
    ],
    examples: [
      { es: "Voglio mangiare qualcosa.", de: "Ich möchte etwas essen." },
      { es: "Voglio viaggiare in Italia.", de: "Ich möchte nach Italien reisen." },
      { es: "Voglio imparare l'italiano.", de: "Ich möchte Italienisch lernen." },
    ],
  },
  {
    id: "devo-inf",
    name: "Devo + Infinito",
    template_es: "Devo {{verbo}}.",
    template_de: "Ich muss {{verbo}}.",
    slots: [
      {
        key: "verbo",
        options: [
          { es: "lavorare", de: "arbeiten" },
          { es: "studiare", de: "lernen" },
          { es: "pulire la casa", de: "das Haus putzen" },
          { es: "fare la spesa", de: "einkaufen" },
          { es: "chiamare mia madre", de: "meine Mutter anrufen" },
          { es: "finire il progetto", de: "das Projekt beenden" },
          { es: "andare dal medico", de: "zum Arzt gehen" },
          { es: "uscire presto", de: "früh losgehen" },
        ],
      },
    ],
    examples: [
      { es: "Devo lavorare domani.", de: "Ich muss morgen arbeiten." },
      { es: "Devo andare dal medico.", de: "Ich muss zum Arzt gehen." },
      {
        es: "Devo finire il progetto oggi.",
        de: "Ich muss das Projekt heute beenden.",
      },
    ],
  },
  {
    id: "sto-per-inf",
    name: "Sto per + Infinito",
    template_es: "Sto per {{verbo}}.",
    template_de: "Ich werde gleich {{verbo}}.",
    slots: [
      {
        key: "verbo",
        options: [
          { es: "comprare il pane", de: "Brot kaufen" },
          { es: "guardare un film", de: "einen Film ansehen" },
          { es: "cucinare la cena", de: "das Abendessen kochen" },
          { es: "chiamare il mio amico", de: "meinen Freund anrufen" },
          { es: "studiare per l'esame", de: "für die Prüfung lernen" },
          { es: "uscire con gli amici", de: "mit Freunden ausgehen" },
          { es: "andare a trovare i miei nonni", de: "meine Großeltern besuchen" },
          { es: "andare a dormire presto", de: "früh schlafen gehen" },
        ],
      },
    ],
    examples: [
      { es: "Sto per cucinare la cena.", de: "Ich werde gleich das Abendessen kochen." },
      {
        es: "Sto per andare a trovare i miei nonni.",
        de: "Ich werde gleich meine Großeltern besuchen.",
      },
      {
        es: "Sto per studiare per l'esame.",
        de: "Ich werde gleich für die Prüfung lernen.",
      },
    ],
  },
  {
    id: "posso-inf",
    name: "Posso + Infinito",
    template_es: "Posso {{verbo}}.",
    template_de: "Ich kann {{verbo}}.",
    slots: [
      {
        key: "verbo",
        options: [
          { es: "parlare inglese", de: "Englisch sprechen" },
          { es: "aiutarti", de: "dir helfen" },
          { es: "aprire la finestra", de: "das Fenster öffnen" },
          { es: "venire domani", de: "morgen kommen" },
          { es: "pagare con la carta", de: "mit Karte bezahlen" },
          { es: "usare il tuo telefono", de: "dein Telefon benutzen" },
          { es: "arrivare tardi", de: "spät ankommen" },
          { es: "ripetere la domanda", de: "die Frage wiederholen" },
        ],
      },
    ],
    examples: [
      {
        es: "Posso aiutarti con la valigia.",
        de: "Ich kann dir mit dem Koffer helfen.",
      },
      { es: "Posso aprire la finestra?", de: "Kann ich das Fenster öffnen?" },
      { es: "Non posso venire domani.", de: "Ich kann morgen nicht kommen." },
    ],
  },
  {
    id: "mi-piace-nome",
    name: "Mi piace + Nome",
    template_es: "Mi piace {{cosa}}.",
    template_de: "Mir gefällt {{cosa}}.",
    slots: [
      {
        key: "cosa",
        options: [
          { es: "il caffè", de: "der Kaffee" },
          { es: "la musica", de: "die Musik" },
          { es: "il cioccolato", de: "die Schokolade" },
          { es: "il calcio", de: "der Fußball" },
          { es: "la spiaggia", de: "der Strand" },
          { es: "il cinema", de: "das Kino" },
          { es: "la primavera", de: "der Frühling" },
          { es: "il silenzio", de: "die Stille" },
        ],
      },
    ],
    examples: [
      { es: "Mi piace il caffè al mattino.", de: "Mir gefällt der Kaffee am Morgen." },
      { es: "Mi piace la musica italiana.", de: "Mir gefällt italienische Musik." },
      { es: "Mi piace la spiaggia in estate.", de: "Mir gefällt der Strand im Sommer." },
    ],
  },
  {
    id: "ho-bisogno-di-nome",
    name: "Ho bisogno di + Nome",
    template_es: "Ho bisogno di {{cosa}}.",
    template_de: "Ich brauche {{cosa}}.",
    slots: [
      {
        key: "cosa",
        options: [
          { es: "più tempo", de: "mehr Zeit" },
          { es: "del tuo aiuto", de: "deine Hilfe" },
          { es: "soldi", de: "Geld" },
          { es: "un medico", de: "einen Arzt" },
          { es: "informazioni", de: "Informationen" },
          { es: "una pausa", de: "eine Pause" },
          { es: "un caffè", de: "einen Kaffee" },
          { es: "pazienza", de: "Geduld" },
        ],
      },
    ],
    examples: [
      { es: "Ho bisogno di più tempo.", de: "Ich brauche mehr Zeit." },
      { es: "Ho bisogno del tuo aiuto per questo.", de: "Ich brauche deine Hilfe dabei." },
      { es: "Ho bisogno di un caffè adesso.", de: "Ich brauche jetzt einen Kaffee." },
    ],
  },
  {
    id: "ce-nome",
    name: "C'è / Ci sono + Nome",
    template_es: "{{cosa}}.",
    template_de: "Es gibt {{cosa}}.",
    slots: [
      {
        key: "cosa",
        options: [
          { es: "C'è un problema", de: "ein Problem" },
          { es: "Ci sono molte persone", de: "viele Leute" },
          { es: "Ci sono due camere", de: "zwei Zimmer" },
          { es: "C'è acqua", de: "Wasser" },
          { es: "C'è una soluzione", de: "eine Lösung" },
          { es: "C'è poco tempo", de: "wenig Zeit" },
          { es: "Ci sono buone notizie", de: "gute Nachrichten" },
          { es: "C'è un mercato vicino", de: "einen Markt in der Nähe" },
        ],
      },
    ],
    examples: [
      { es: "C'è un problema con la macchina.", de: "Es gibt ein Problem mit dem Auto." },
      { es: "Ci sono molte persone in strada.", de: "Es gibt viele Leute auf der Straße." },
      { es: "C'è acqua in frigo.", de: "Es gibt Wasser im Kühlschrank." },
    ],
  },
  {
    id: "sto-gerundio",
    name: "Sto + Gerundio",
    template_es: "Sto {{gerundio}}.",
    template_de: "Ich {{gerundio}} gerade.",
    slots: [
      {
        key: "gerundio",
        options: [
          { es: "cucinando", de: "koche" },
          { es: "lavorando", de: "arbeite" },
          { es: "studiando", de: "lerne" },
          { es: "leggendo", de: "lese" },
          { es: "dormendo", de: "schlafe" },
          { es: "mangiando", de: "esse" },
          { es: "scrivendo", de: "schreibe" },
          { es: "pulendo", de: "putze" },
        ],
      },
    ],
    examples: [
      { es: "Sto cucinando.", de: "Ich koche gerade." },
      { es: "Sto studiando l'italiano.", de: "Ich lerne gerade Italienisch." },
      { es: "Sto dormendo.", de: "Ich schlafe gerade." },
    ],
  },
  {
    id: "dove-e-nome",
    name: "Dov'è + Nome?",
    template_es: "Dov'è {{lugar}}?",
    template_de: "Wo ist {{lugar}}?",
    slots: [
      {
        key: "lugar",
        options: [
          { es: "il bagno", de: "die Toilette" },
          { es: "la stazione", de: "der Bahnhof" },
          { es: "l'hotel", de: "das Hotel" },
          { es: "la farmacia", de: "die Apotheke" },
          { es: "il supermercato", de: "der Supermarkt" },
          { es: "la fermata dell'autobus", de: "die Bushaltestelle" },
          { es: "l'aeroporto", de: "der Flughafen" },
          { es: "l'uscita", de: "der Ausgang" },
        ],
      },
    ],
    examples: [
      { es: "Dov'è il bagno?", de: "Wo ist die Toilette?" },
      { es: "Dov'è la stazione dei treni?", de: "Wo ist der Bahnhof?" },
      {
        es: "Dov'è la farmacia più vicina?",
        de: "Wo ist die nächste Apotheke?",
      },
    ],
  },
  {
    id: "e-aggettivo",
    name: "È + Aggettivo",
    template_es: "È {{adjetivo}}.",
    template_de: "Es ist {{adjetivo}}.",
    slots: [
      {
        key: "adjetivo",
        options: [
          { es: "facile", de: "einfach" },
          { es: "difficile", de: "schwierig" },
          { es: "importante", de: "wichtig" },
          { es: "interessante", de: "interessant" },
          { es: "caro", de: "teuer" },
          { es: "economico", de: "günstig" },
          { es: "divertente", de: "lustig" },
          { es: "necessario", de: "notwendig" },
        ],
      },
    ],
    examples: [
      { es: "È molto facile.", de: "Es ist sehr einfach." },
      { es: "È importante esercitarsi ogni giorno.", de: "Es ist wichtig, jeden Tag zu üben." },
      { es: "È un po' caro.", de: "Es ist etwas teuer." },
    ],
  },
];

function main(): void {
  const dir = path.dirname(OUTPUT_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(PATTERNS, null, 2)}\n`, "utf-8");
  console.log(`OK: ${PATTERNS.length} Satzmuster in data/patterns.json geschrieben.`);
}

main();
