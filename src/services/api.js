import axios from "axios";

/**
 * Centralised HTTP client for TheMealDB.
 * Every request in the app goes through this instance so timeouts,
 * base URL and error normalisation live in exactly one place.
 */
export const MEALDB_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

const api = axios.create({
  baseURL: MEALDB_BASE_URL,
  timeout: 15000,
  headers: { Accept: "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "Something went wrong while talking to the recipe database.";
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      message = "The request timed out. Please try again.";
    } else if (error.response) {
      message =
        error.response.status === 404
          ? "We couldn't find that recipe."
          : `The recipe database responded with an error (${error.response.status}).`;
    } else if (error.request) {
      message = "Network error — please check your connection and try again.";
    }
    return Promise.reject(new Error(message));
  }
);

export default api;
