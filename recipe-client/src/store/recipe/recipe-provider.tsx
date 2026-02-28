import { useState, useEffect, type ReactNode } from "react";
import RecipeContext, { type Recipe } from "./recipe-context";
import api from "../../utils/axios";
import { API_PATHS } from "../../utils/apiPath";

interface RecipeProviderProps {
  children: ReactNode;
}

export const RecipeProvider = ({ children }: RecipeProviderProps) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const response = await api.get(API_PATHS.RECIPE.GET_ALL);
      setRecipes(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setError("Failed to load recipes.");
    } finally {
      setLoading(false);
    }
  };

  const getRecipeById = async (id: string): Promise<Recipe | null> => {
    try {
      const response = await api.get(API_PATHS.RECIPE.GET_ONE(id));
      return response.data;
    } catch (err) {
      console.error(`Error fetching recipe ${id}:`, err);
      return null;
    }
  };

  const createRecipe = async (formData: FormData): Promise<void> => {
    try {
      await api.post(API_PATHS.RECIPE.CREATE, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await fetchRecipes();
    } catch (err) {
      console.error("Error creating recipe:", err);
      throw err;
    }
  };

  const removeRecipe = async (id: string): Promise<void> => {
    try {
      await api.delete(API_PATHS.RECIPE.DELETE(id));

      setRecipes((prevRecipes) =>
        prevRecipes.filter((recipe) => recipe.id !== id)
      );
    } catch (err) {
      console.error("Error deleting recipe:", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        loading,
        error,
        fetchRecipes,
        getRecipeById,
        searchTerm,
        setSearchTerm,
        createRecipe,
        removeRecipe,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
};
