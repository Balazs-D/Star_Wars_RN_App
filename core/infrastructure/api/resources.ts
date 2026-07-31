import { createResourceApi } from "./createResourceApi";
import { SwapiListItem } from "./types";

export const filmsApi = createResourceApi<SwapiListItem>("films");
export const peopleApi = createResourceApi<SwapiListItem>("people");
export const planetsApi = createResourceApi<SwapiListItem>("planets");
export const starshipsApi = createResourceApi<SwapiListItem>("starships");
export const vehiclesApi = createResourceApi<SwapiListItem>("vehicles");
export const speciesApi = createResourceApi<SwapiListItem>("species");
