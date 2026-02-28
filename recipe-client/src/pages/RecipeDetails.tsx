import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipe";
import Navbar from "../components/Navbar";
import {
  ArrowLeft,
  Loader2,
  Utensils,
  ChefHat,
  Flame,
  Trash2,
} from "lucide-react";
import { type Recipe } from "../store/recipe/recipe-context";
import { BASE_URL } from "../utils/apiPath";
import Loading from "../components/Loading";

const RecipeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { getRecipeById, loading: dataLoading, removeRecipe } = useRecipes();

  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const [minLoading, setMinLoading] = useState(true);

  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!id) return;
      const data = await getRecipeById(id);
      setRecipe(data);
      const timer = setTimeout(() => {
        setMinLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
    };
    loadData();
  }, [id, getRecipeById]);

  const handleDelete = async () => {
    if (!id || !recipe) return;

    if (
      window.confirm(
        `Sigurado ka nga gusto nimong papason ang "${recipe.title}"?`
      )
    ) {
      try {
        setIsDeleting(true);
        await removeRecipe(id);
        navigate("/");
      } catch (error) {
        console.error("Failed to delete recipe:", error);
        alert("Failed to delete recipe. Please try again.");
        setIsDeleting(false);
      }
    }
  };

  if (dataLoading || minLoading) {
    return <Loading />;
  }

  if (!recipe)
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-black text-gray-900">
              Wala Nakit-an ang Resipe
            </h2>
            <button
              onClick={() => navigate("/")}
              className="text-orange-600 font-bold hover:text-orange-700 underline underline-offset-4"
            >
              Balik sa Kusina
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50/30 font-sans pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate("/")}
            className="group flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-bold text-sm uppercase tracking-wide"
          >
            <div className="bg-white p-2 rounded-full border border-gray-200 shadow-sm group-hover:border-orange-200 group-hover:bg-orange-50 transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:text-orange-600" />
            </div>
            Balik sa Home
          </button>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="group flex items-center gap-2 px-4 py-2 bg-red-500 text-white hover:bg-red-50 hover:text-red-600 border border-gray-200 hover:border-red-200 rounded-full shadow-sm transition-all font-bold text-sm uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeleting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Trash2 className="w-4 h-4" />
            )}
            {isDeleting ? "Deleting..." : "Delete Recipe"}
          </button>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <div className="relative w-full h-64 md:h-80 lg:h-96 bg-gray-100 group overflow-hidden">
            {recipe.logo ? (
              <img
                src={`${BASE_URL}${recipe.logo}`}
                alt={recipe.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-orange-50 text-orange-200">
                <Utensils className="w-20 h-20 mb-2 opacity-50" />
                <span className="text-orange-300 font-bold uppercase tracking-widest text-sm">
                  No Image
                </span>
              </div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>

            {/* Floating Title on Image (Mobile/Tablet) */}
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white translate-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest mb-3 shadow-lg">
                <Flame className="w-3 h-3 fill-white" /> Featured Dish
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none drop-shadow-lg">
                {recipe.title}
              </h1>
            </div>
          </div>

          <div className="p-6 md:p-10 lg:p-12">
            {/* --- META DATA BAR --- */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-gray-100 mb-10">
              {/* Description */}
              <div className="md:w-2/3">
                <p className="text-gray-600 text-lg leading-relaxed font-medium">
                  {recipe.description ? (
                    `"${recipe.description}"`
                  ) : (
                    <span className="text-gray-400 italic">
                      No description provided.
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* --- MAIN CONTENT GRID --- */}
            <div className="grid md:grid-cols-12 gap-12">
              {/* LEFT: INGREDIENTS (Smaller column) */}
              <div className="md:col-span-5 lg:col-span-4 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 p-2.5 rounded-xl text-green-700 rotate-3">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                    Mga Sagol
                  </h3>
                </div>

                <div className="bg-gray-50/50 rounded-3xl p-6 border border-gray-200/60">
                  <ul className="space-y-4">
                    {!recipe.ingredients || recipe.ingredients.length === 0 ? (
                      <li className="text-gray-400 italic text-sm text-center py-4">
                        No ingredients listed.
                      </li>
                    ) : (
                      recipe.ingredients
                        .sort((a, b) => a.ordinalPosition - b.ordinalPosition)
                        .map((ing, i) => (
                          <li key={i} className="flex items-start gap-4 group">
                            {/* Checkbox circle */}
                            <div className="mt-1 w-5 h-5 rounded-full border-2 border-gray-300 bg-white group-hover:border-orange-500 group-hover:bg-orange-500 transition-all shrink-0 cursor-pointer flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100" />
                            </div>
                            <div className="text-gray-600 leading-snug group-hover:text-gray-900 transition-colors">
                              <span className="font-bold text-gray-900">
                                {ing.quantity} {ing.unit}
                              </span>{" "}
                              <span>{ing.ingredient}</span>
                            </div>
                          </li>
                        ))
                    )}
                  </ul>
                </div>
              </div>

              {/* RIGHT: INSTRUCTIONS (Larger column) */}
              <div className="md:col-span-7 lg:col-span-8 space-y-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-orange-100 p-2.5 rounded-xl text-orange-600 -rotate-3">
                    <ChefHat className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                    Unsaon Pag-Luto
                  </h3>
                </div>

                <div className="space-y-6">
                  {(!dataLoading && !recipe.instructions) ||
                  recipe.instructions.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200 text-gray-400">
                      Empty pa ang kusina. Wala pay instructions.
                    </div>
                  ) : (
                    recipe.instructions
                      .sort((a, b) => a.ordinalPosition - b.ordinalPosition)
                      .map((inst, i) => (
                        <div key={i} className="relative pl-4 group">
                          {/* Vertical Line connecting steps */}
                          {i !== recipe.instructions!.length - 1 && (
                            <div className="absolute left-6.75 top-10 bottom-6 w-0.5 bg-gray-100 group-hover:bg-orange-100 transition-colors"></div>
                          )}

                          <div className="flex gap-5">
                            {/* Step Number Bubble */}
                            <div className="shrink-0 w-14 h-14 rounded-2xl bg-white border-2 border-gray-100 text-gray-400 font-black text-xl flex items-center justify-center shadow-sm group-hover:border-orange-500 group-hover:text-orange-600 group-hover:scale-110 transition-all duration-300 z-10">
                              {i + 1}
                            </div>

                            {/* Step Text Card */}
                            <div className="flex-1 py-1">
                              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-orange-400 transition-colors">
                                Step {i + 1}
                              </h4>
                              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                                {inst.instruction}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RecipeDetails;
