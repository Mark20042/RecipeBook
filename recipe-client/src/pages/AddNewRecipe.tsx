import React, { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Upload,
  Save,
  X,
  ArrowLeft,
  Loader2,
  ImagePlus,
  AlignLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipe";
import toast, { Toaster } from "react-hot-toast";

import {
  IngredientsSection,
  type IngredientInput,
} from "../components/IngredientsSection";
import {
  InstructionsSection,
  type InstructionInput,
} from "../components/InstructionsSection";

const AddNewRecipe = () => {
  const navigate = useNavigate();
  const { createRecipe } = useRecipes();

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [ingredients, setIngredients] = useState<IngredientInput[]>([
    { tempId: crypto.randomUUID(), ingredient: "", quantity: "", unit: "" },
  ]);

  const [instructions, setInstructions] = useState<InstructionInput[]>([
    { tempId: crypto.randomUUID(), instruction: "" },
  ]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size too big! Max 5MB.");
        return;
      }
      setImageFile(file);
      const objectUrl = URL.createObjectURL(file);
      setImagePreview(objectUrl);
      toast.success("Image uploaded!");
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    toast("Image removed", { icon: "🗑️" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a recipe title!");
      return;
    }

    setLoading(true);
    const toastId = toast.loading("Saving your delicious recipe...");

    try {
      const formData = new FormData();
      formData.append("Title", title);
      formData.append("Description", description);
      if (imageFile) formData.append("ImageFile", imageFile);

      const cleanIngredients = ingredients.map((ing, index) => ({
        ingredient: ing.ingredient,
        quantity: ing.quantity,
        unit: ing.unit,
        ordinalPosition: index + 1,
      }));

      const cleanInstructions = instructions.map((inst, index) => ({
        instruction: inst.instruction,
        ordinalPosition: index + 1,
      }));

      formData.append("IngredientsJson", JSON.stringify(cleanIngredients));
      formData.append("InstructionsJson", JSON.stringify(cleanInstructions));

      await createRecipe(formData);
      toast.success("Recipe saved successfully!", { id: toastId });
      navigate("/");
    } catch (err) {
      console.error("Error creating recipe:", err);
      toast.error("Agay! Failed to save recipe.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/30 font-sans pb-20">
      <Navbar />
      <Toaster position="top-center" reverseOrder={false} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="bg-white p-3 rounded-full border border-gray-200 shadow-sm hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                Mag-Lu2 Ta!
              </h1>
              <p className="text-gray-500 font-medium">
                Share your secret recipe with the community.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-3 rounded-full font-bold text-gray-500 hover:text-gray-900 hover:bg-white transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-8 py-3 rounded-full font-bold text-white bg-gray-900 hover:bg-orange-600 shadow-xl shadow-gray-200 hover:shadow-orange-200 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" /> Save Recipe
                </>
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="bg-orange-100 p-2 rounded-xl text-orange-600">
                <AlignLeft className="w-5 h-5" />
              </div>
              Basic Information
            </h2>

            <div className="grid md:grid-cols-12 gap-8">
              {/* Left Column: Image */}
              <div className="md:col-span-5 lg:col-span-4">
                <label
                  className={`flex flex-col items-center justify-center w-full h-64 md:h-full min-h-[250px] border-2 border-dashed rounded-[2rem] cursor-pointer transition-all duration-300 overflow-hidden relative
                      ${
                        imagePreview
                          ? "border-orange-200 bg-orange-50/30"
                          : "border-gray-200 bg-gray-50/50 hover:bg-white hover:border-orange-300 hover:shadow-lg hover:shadow-orange-100"
                      }`}
                >
                  {imagePreview ? (
                    <>
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="bg-white/20 p-3 rounded-full mb-2 backdrop-blur-md">
                          <ImagePlus className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-white font-bold text-sm tracking-wide">
                          Change Photo
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400 group-hover:text-orange-500 transition-colors duration-300">
                      <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Upload className="w-8 h-8" />
                      </div>
                      <p className="mb-1 text-base font-bold text-gray-600 group-hover:text-gray-900">
                        Upload Photo
                      </p>
                      <p className="text-xs font-medium text-gray-400">
                        Max 5MB
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
                {imagePreview && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      removeImage();
                    }}
                    className="absolute top-4 right-4 md:right-auto md:left-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-gray-500 hover:text-red-500 hover:bg-red-50 z-20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Right Column: Inputs */}
              <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-6 justify-center">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">
                    Recipe Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sinigang na Baboy"
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-4 focus:ring-orange-50/50 outline-hidden transition-all text-lg font-medium text-gray-900 placeholder-gray-400"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell us a story about this dish..."
                    className="w-full h-full min-h-[140px] px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-200 focus:ring-4 focus:ring-orange-50/50 outline-hidden transition-all text-gray-900 placeholder-gray-400 font-medium resize-none leading-relaxed"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <IngredientsSection
              ingredients={ingredients}
              setIngredients={setIngredients}
            />
            <InstructionsSection
              instructions={instructions}
              setInstructions={setInstructions}
            />
          </div>
        </form>
      </main>
    </div>
  );
};

export default AddNewRecipe;
