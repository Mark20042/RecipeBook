using RecipeBook.ServiceLibrary.Entities;
using RecipeBook.ServiceLibrary.Repositories;

namespace RecipeBook.ServiceLibrary.Domains
{
    
    public class Recipe
    {
        private readonly IRecipeRepository _recipeRepository;

      
        public Recipe(IRecipeRepository recipeRepository)
        {
            _recipeRepository = recipeRepository;
        }

        // Add New Recipe
        public async Task<int> RegisterNewRecipeAsync(RecipeEntity entity)
        {
            
            if (string.IsNullOrEmpty(entity.Title))
            {
                throw new Exception("Recipe Title is required!");
            }

            if (entity.Ingredients == null || entity.Ingredients.Count == 0)
            {
                throw new Exception("You cannot create a recipe without ingredients.");
            }

           
            return await _recipeRepository.InsertAsync(entity);
        }


        // Logic for Getting All Recipes
        public async Task<List<RecipeEntity>> GetAllRecipesAsync()
        {
            //  add logic here (e.g., filter out deleted recipes)
            return await _recipeRepository.GetAllAsync();
        }

        // Logic for Getting One Recipe
        public async Task<RecipeEntity?> GetRecipeByIdAsync(Guid id)
        {
            return await _recipeRepository.GetOneAsync(id);
        }


        public async Task<int> DeleteRecipeAsync(Guid id)
        {
            // Pass the command down to the repository
            return await _recipeRepository.DeleteAsync(id);
        }
    }
}