export const en = {
  common: {
    loading: "Loading...",
    start: "Start",
    instructions: "Instructions",
  },
  navigation: {
    startPage: "Start Page",
    categoriesBack: "Categories",
  },
  errors: {
    generic: {
      title: "Something went wrong",
      description: "Please try again or go back to the start page.",
      action: "Back to start",
    },
  },
  categories: {
    title: "Categories",
    totalResults: "Total Results: {{count}}",
    loadingAccessibility: "{{category}} view is loading",
    listLoadingAccessibility: "Categories are loading",
    accessibleButtonLabel: "Go to {{category}} screen ",

    labels: {
      films: "Films",
      people: "People",
      planets: "Planets",
      species: "Species",
      vehicles: "Vehicles",
      starships: "Starships",
    },
  },
} as const;
