export const BASE_URL = "http://localhost:5400";

export const API_PATHS = {
  RECIPE: {
    GET_ALL: "/api/recipe",
    CREATE: "/api/recipe/addnewrecipe",

    GET_ONE: (id: string) => `/api/recipe/${id}`,
    UPDATE: (id: string) => `/api/recipe/${id}`,
    DELETE: (id: string) => `/api/recipe/${id}`,
  },

  INGREDIENT: {
    GET_ALL: "/api/ingredient",
    CREATE: "/api/ingredient",
  },

  AUTH: {
    LOGIN: "/api/auth/login",
    REGISTER: "/api/auth/register",
  },
};
