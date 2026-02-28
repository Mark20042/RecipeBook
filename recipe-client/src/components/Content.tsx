import { useState, useEffect, useMemo } from "react";
import { useRecipes } from "../hooks/useRecipe";
import { ArrowRight, Utensils, Sparkles, ChefHat } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "./../utils/apiPath";
import Loading from "./Loading";

// Fisher Yates Algorithm
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const Content = () => {
  const { recipes, loading: dataLoading, error, searchTerm } = useRecipes();
  const navigate = useNavigate();

  const [minLoading, setMinLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const shuffledRecipes = useMemo(() => shuffleArray(recipes), [recipes]);

  const filteredRecipes = shuffledRecipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (dataLoading || minLoading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 min-h-screen flex items-center justify-center">
        <div className="bg-red-50 border border-red-100 rounded-3xl p-8 text-center shadow-sm w-full">
          <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <Utensils className="text-red-500" />
          </div>
          <p className="text-red-700 font-bold text-lg mb-1">
            Agay! Nasunog ang niluto!
          </p>
          <p className="text-red-400 text-sm mb-4">
            Naa juy sayop ani: {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="text-red-600 hover:text-red-800 underline text-sm font-semibold"
          >
            Luto-a Usab (Reload)
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="relative mb-12 bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-[2.5rem] p-8 md:p-12 overflow-hidden border border-orange-100/50">
        <div className="relative z-10 w-full max-w-6xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm text-orange-600 text-xs font-bold uppercase tracking-wider mb-4 border border-orange-100 shadow-sm">
            <Sparkles size={12} /> Mga Resipe nga makapaingon kag kini
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
            Kaon Gusto,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
              Luto Ayaw?
            </span>
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-5xl">
            <span className="font-bold text-orange-600">
              Gigutom ba ka niya?
            </span>{" "}
            Pasagdi to siya, dili to siya makaon! Pag-luto na lang diri kay sure
            pa nga lami ug mapuno imong tiyan. Undangi na sige'g order sa food
            delivery kay mahal na ang fee. Mas maayo pang mabusog kaysa
            magsige'g huwat sa chat nga dili mo-reply!
          </p>
        </div>

        <div className="absolute -right-10 -bottom-10 text-orange-200/40 rotate-12 pointer-events-none">
          <ChefHat size={240} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            onClick={() => navigate(`/recipe/${recipe.id}`)}
            className="group bg-white rounded-4xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-orange-100/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col h-full"
          >
            <div className="h-56 relative overflow-hidden bg-orange-50">
              {recipe.logo ? (
                <img
                  src={`${BASE_URL}${recipe.logo}`}
                  alt={recipe.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-orange-300 group-hover:bg-orange-100/50 transition-colors">
                  <Utensils className="w-12 h-12 mb-2 opacity-40" />
                  <span className="text-sm font-medium opacity-60">
                    Wala pay picture
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-1">
                {recipe.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-6 flex-1">
                {recipe.description ||
                  "Wala butangi ug description, kay lami ra daw kaayo."}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider group-hover:text-orange-500 transition-colors">
                  Tan-awa ang Resipe
                </span>
                <button className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- EMPTY STATE --- */}
      {!dataLoading && !minLoading && recipes.length === 0 && (
        <div className="text-center py-24 bg-gray-50/50 rounded-[2.5rem] border border-dashed border-gray-200 mt-8">
          <div className="inline-flex p-4 bg-white rounded-full shadow-sm mb-4">
            <Utensils className="w-8 h-8 text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            Hala, walay sud-an?!
          </h3>
          <p className="text-gray-400 mb-6">
            Hawan pas' pitaka ang kusina karon.
          </p>
          <button
            onClick={() => navigate("/create")}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-full shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5"
          >
            Pag-una ug Luto Bi!
          </button>
        </div>
      )}
    </main>
  );
};

export default Content;
