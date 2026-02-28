import { createContext } from "react";

export interface Ingredient {
  recipeId: string;
  ordinalPosition: number;
  unit?: string;
  quantity: number;
  ingredient: string; // This is the name (e.g., "Flour")
}

export interface Instruction {
  recipeId: string;
  ordinalPosition: number;
  instruction: string; // This is the step text
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  logo?: string; // Added this from your entity
  createdDate: string; // Added this from your entity

  ingredients: Ingredient[];
  instructions: Instruction[];
}

export interface RecipeContextType {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  fetchRecipes: () => Promise<void>; // Fetch All
  getRecipeById: (id: string) => Promise<Recipe | null>; // Fetch One
  createRecipe: (formData: FormData) => Promise<void>; // Create
  removeRecipe: (id: string) => Promise<void>; // Delete
  //For Search
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const RecipeContext = createContext<RecipeContextType | null>(null);

export default RecipeContext;
