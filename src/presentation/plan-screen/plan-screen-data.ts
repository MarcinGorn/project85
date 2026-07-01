export type PlanTone = "blue" | "green" | "orange";

export type TrainingDay = {
  id: string;
  day: string;
  type: string;
  title: string;
  duration: string;
  intensity: string;
  note: string;
};

export type TrainingWeek = {
  id: string;
  title: string;
  focus: string;
  summary: string;
  days: TrainingDay[];
};

export type TrainingPhase = {
  id: string;
  title: string;
  timeframe: string;
  goal: string;
  tone: PlanTone;
  stats: Array<{
    label: string;
    value: string;
  }>;
  weeks: TrainingWeek[];
};

export const planScreenData = {
  hero: {
    eyebrow: "Plan treningowy",
    title: "Trzy spokojne etapy. Jeden kierunek.",
    description:
      "Plan układa bieganie, judo, siłę, rower i mobilność w tygodnie, które da się realnie wykonać."
  },
  phases: [
    {
      id: "before-croatia",
      title: "Przed Chorwacją",
      timeframe: "Etap 1",
      goal: "Zbudować rytm, nie ambicję. Regularność, lekki tlen i mocniejsze nogi.",
      tone: "blue",
      stats: [
        { label: "Biegi", value: "3x" },
        { label: "Siła", value: "2x" },
        { label: "Judo", value: "1x" }
      ],
      weeks: [
        {
          id: "before-croatia-week",
          title: "Tydzień bazowy",
          focus: "Rytm i lekkość",
          summary: "Bez ścigania. Każdy trening ma zostawić energię na następny dzień.",
          days: [
            {
              id: "bc-mon",
              day: "Pon",
              type: "Bieg + Judo",
              title: "Spokojny rozruch",
              duration: "25-30 min",
              intensity: "Lekko",
              note: "Rano marszobieg, wieczorem judo."
            },
            {
              id: "bc-tue",
              day: "Wt",
              type: "Siła",
              title: "Taśmy + core",
              duration: "35-45 min",
              intensity: "Kontrola",
              note: "Przysiad, wiosłowanie, pompki, dead bug."
            },
            {
              id: "bc-wed",
              day: "Śr",
              type: "Tlen",
              title: "Bieg albo rower",
              duration: "30-40 min",
              intensity: "Rozmownie",
              note: "Jeśli nogi są ciężkie, wybierz rower."
            },
            {
              id: "bc-thu",
              day: "Czw",
              type: "Siła",
              title: "Nogi + mobilność",
              duration: "35-45 min",
              intensity: "Stabilnie",
              note: "Wykroki, RDL z taśmą, Pallof press."
            },
            {
              id: "bc-fri",
              day: "Pt",
              type: "Bieg",
              title: "Krótko i lekko",
              duration: "20-30 min",
              intensity: "Bardzo lekko",
              note: "Może być marszobieg."
            },
            {
              id: "bc-sat",
              day: "Sob",
              type: "Dłużej",
              title: "Spokojny długi trening",
              duration: "40-60 min",
              intensity: "Bez presji",
              note: "Bieg, marszobieg albo aktywny rower."
            },
            {
              id: "bc-sun",
              day: "Nd",
              type: "Regeneracja",
              title: "Spacer i mobilność",
              duration: "10-30 min",
              intensity: "Miękko",
              note: "Biodra, kostki, plecy."
            }
          ]
        }
      ]
    },
    {
      id: "croatia",
      title: "Chorwacja",
      timeframe: "Etap 2",
      goal: "Utrzymać ruch bez napięcia. Urlop ma pomagać, nie testować dyscyplinę.",
      tone: "orange",
      stats: [
        { label: "Biegi", value: "2x" },
        { label: "Ruch", value: "Codziennie" },
        { label: "Cel", value: "Lekko" }
      ],
      weeks: [
        {
          id: "croatia-week",
          title: "Tydzień urlopowy",
          focus: "Aktywnie, ale luźno",
          summary: "Rano krótko, w dzień dużo chodzenia, wieczorem bez długu regeneracyjnego.",
          days: [
            {
              id: "cr-mon",
              day: "Pon",
              type: "Bieg",
              title: "Lekki start",
              duration: "20-30 min",
              intensity: "Swobodnie",
              note: "Tylko jeśli temperatura pozwala."
            },
            {
              id: "cr-tue",
              day: "Wt",
              type: "Ruch",
              title: "Spacer, rower lub pływanie",
              duration: "30+ min",
              intensity: "Naturalnie",
              note: "Aktywny dzień liczy się jako trening."
            },
            {
              id: "cr-wed",
              day: "Śr",
              type: "Bieg",
              title: "Poranny tlen",
              duration: "25-40 min",
              intensity: "Lekko",
              note: "Bez patrzenia na tempo."
            },
            {
              id: "cr-thu",
              day: "Czw",
              type: "Mobilność",
              title: "Reset bioder",
              duration: "10 min",
              intensity: "Cicho",
              note: "Kostki, biodra, oddech."
            },
            {
              id: "cr-fri",
              day: "Pt",
              type: "Opcja",
              title: "Krótki bieg albo podbiegi",
              duration: "20-30 min",
              intensity: "Tylko świeżo",
              note: "Jeśli czujesz zmęczenie, zamień na spacer."
            },
            {
              id: "cr-sat",
              day: "Sob",
              type: "Aktywny dzień",
              title: "Zwiedzanie i ruch",
              duration: "Dowolnie",
              intensity: "Bez planu",
              note: "Nie trzeba poprawiać dobrego dnia."
            },
            {
              id: "cr-sun",
              day: "Nd",
              type: "Odpoczynek",
              title: "Pełny luz",
              duration: "0-20 min",
              intensity: "Regeneracja",
              note: "Sen i spacer wystarczą."
            }
          ]
        }
      ]
    },
    {
      id: "after-croatia",
      title: "Po Chorwacji",
      timeframe: "Etap 3",
      goal: "Wejść w mocniejszy blok: 10 km, nogi, core i kondycja pod judo.",
      tone: "green",
      stats: [
        { label: "Biegi", value: "4x" },
        { label: "Siła", value: "2x" },
        { label: "Długi", value: "75m" }
      ],
      weeks: [
        {
          id: "after-croatia-week",
          title: "Tydzień rozwoju",
          focus: "Tlen, nogi, konsekwencja",
          summary: "Więcej objętości, ale nadal bez heroizmu. Celem jest komfortowe 10 km.",
          days: [
            {
              id: "ac-mon",
              day: "Pon",
              type: "Bieg + Judo",
              title: "Spokojny bieg",
              duration: "30 min",
              intensity: "Tlen",
              note: "Wieczorem judo, bez dokładania ambicji."
            },
            {
              id: "ac-tue",
              day: "Wt",
              type: "Siła",
              title: "Całe ciało + core",
              duration: "45 min",
              intensity: "RPE 7",
              note: "Taśmy, kontrola, stabilny tułów."
            },
            {
              id: "ac-wed",
              day: "Śr",
              type: "Bieg",
              title: "Spokojny + przebieżki",
              duration: "35-45 min",
              intensity: "Lekko",
              note: "Na końcu 4 krótkie przebieżki."
            },
            {
              id: "ac-thu",
              day: "Czw",
              type: "Moc nóg",
              title: "Taśmy i sprężystość",
              duration: "40-45 min",
              intensity: "Dynamicznie",
              note: "Monster walk, przysiady, skoki, Pallof."
            },
            {
              id: "ac-fri",
              day: "Pt",
              type: "Bieg",
              title: "Regeneracyjny",
              duration: "25-35 min",
              intensity: "Bardzo lekko",
              note: "Ma być łatwiej niż chcesz."
            },
            {
              id: "ac-sat",
              day: "Sob",
              type: "Długi bieg",
              title: "Budowanie 10 km",
              duration: "50-75 min",
              intensity: "Cierpliwie",
              note: "Wydłużaj stopniowo."
            },
            {
              id: "ac-sun",
              day: "Nd",
              type: "Regeneracja",
              title: "Rower, spacer, mobilność",
              duration: "20-60 min",
              intensity: "Miękko",
              note: "Zdejmij napięcie z tygodnia."
            }
          ]
        }
      ]
    }
  ] satisfies TrainingPhase[]
};
