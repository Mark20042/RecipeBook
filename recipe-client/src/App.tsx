import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import AddNewRecipe from "./pages/AddNewRecipe";
// <--- Import this
import { RecipeProvider } from "./store/recipe/recipe-provider";

const App = () => {
  return (
    <RecipeProvider>
      <Routes>
        {/* Main Dashboard */}
        <Route path="/" element={<Home />} />
        {/* Create New Recipe Page */}
        <Route path="/create" element={<AddNewRecipe />} />

        {/* Detail Page */}
        <Route path="/recipe/:id" element={<RecipeDetails />} />
      </Routes>
    </RecipeProvider>
  );
};

export default App;
