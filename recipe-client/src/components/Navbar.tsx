import { Plus, Search, Menu, UtensilsCrossed, Heart, Code } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipe";

const Navbar = () => {
  const { searchTerm, setSearchTerm } = useRecipes();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 font-sans transition-all duration-300">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => navigate("/")}
          >
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-2.5 rounded-2xl shadow-lg shadow-orange-500/20 group-hover:rotate-12 group-hover:scale-105 transition-all duration-300 ease-out">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-2xl font-black text-gray-800 tracking-tight leading-none group-hover:text-orange-600 transition-colors duration-300">
                Lu
                <span className="text-orange-600 group-hover:text-gray-800 transition-colors duration-300">
                  2
                </span>
                anan
              </span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mt-1 opacity-80 group-hover:opacity-100 transition-opacity">
                Ang Imong Online Kusina
              </span>
            </div>
          </div>

          {/* --- CENTER: Search Bar --- */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors duration-300" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Unsay atong lu2-on karon? (What's cooking?)"
              className="block w-full pl-11 pr-4 py-2.5 border border-transparent bg-gray-100/80 rounded-2xl leading-5 text-gray-900 placeholder-gray-400 
                         focus:outline-hidden focus:bg-white focus:border-orange-100 focus:ring-4 focus:ring-orange-50/50 
                         transition-all duration-300 text-sm font-medium shadow-inner focus:shadow-lg"
            />
          </div>

          {/* --- RIGHT: Actions --- */}
          <div className="flex items-center gap-5">
            {/* 1. Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 text-sm font-bold text-gray-500">
              <button
                onClick={() => navigate("/")}
                className="hover:text-orange-600 hover:bg-orange-50/50 px-4 py-2 rounded-xl transition-all duration-300"
              >
                Mga Resipe
              </button>
              <button className="hover:text-orange-600 hover:bg-orange-50/50 px-4 py-2 rounded-xl transition-all duration-300">
                Paborito
              </button>
            </div>

            <div className="w-px h-8 bg-gray-200/60 hidden xl:block rotate-12"></div>

            {/* 2. Developer Pill */}
            <div className="hidden xl:flex items-center gap-2 px-4 py-1.5 bg-gray-50/50 border border-gray-100 rounded-full hover:border-orange-200 hover:bg-white transition-all duration-300 cursor-default group/dev">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover/dev:text-gray-500">
                Built by
              </span>
              <a
                href="#"
                className="flex items-center gap-1.5 text-xs font-black text-gray-800 hover:text-orange-600 transition-colors"
              >
                <Code className="w-3.5 h-3.5" /> AzoreDev
              </a>
              <Heart className="w-3 h-3 text-red-400 fill-red-400 animate-pulse ml-0.5" />
            </div>

            {/* 3. Main Actions */}
            <div className="flex items-center gap-3">
              {/* --- ACTION BUTTON: Navigate to Create Page --- */}
              <button
                onClick={() => navigate("/create")} // <--- ADDED NAVIGATION HERE
                className="flex items-center gap-2 bg-gray-900 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 shadow-lg shadow-gray-200 hover:shadow-orange-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group whitespace-nowrap"
              >
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                <span className="hidden sm:inline">Mag-Lu2 Ta!</span>
              </button>

              <button className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
                <Menu className="w-6 h-6" />
              </button>

              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-orange-100 to-orange-200 border-2 border-white shadow-sm flex items-center justify-center text-orange-700 font-extrabold text-xs cursor-pointer hover:ring-2 hover:ring-orange-200 hover:scale-105 transition-all duration-300">
                AZ
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
