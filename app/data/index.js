// The data service the app uses, configured from VITE_* variables.
import { createDataService } from "./service.js";

export const data = createDataService(import.meta.env);
export { TEAMS } from "./service.js";
