export const de = {
  common: {
    loading: "Lädt...",
    start: "Start",
    instructions: "Anleitung",
  },
  navigation: {
    startPage: "Startseite",
    categoriesBack: "Kategorien",
  },
  errors: {
    generic: {
      title: "Ein Fehler ist aufgetreten",
      description: "Bitte versuche es erneut oder gehe zurück zur Startseite.",
      action: "Zur Startseite",
    },
  },
  categories: {
    title: "Kategorien",
    totalResults: "Gesamte Ergebnisse: {{count}}",
    loadingAccessibility: "{{category}} Ansicht wird geladen",
    listLoadingAccessibility: "Kategorien werden geladen",
    accessibleButtonLabel: "{{category}} Ansicht öffnen",
    labels: {
      films: "Filme",
      people: "Charaktere",
      planets: "Planeten",
      species: "Spezies",
      vehicles: "Fahrzeuge",
      starships: "Raumschiffe",
    },
  },
} as const;
