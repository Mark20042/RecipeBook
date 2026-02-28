using RecipeBook.ServiceLibrary.Entities;
using RecipeBook.ServiceLibrary.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Transactions;

namespace RecipeBook.ServiceLibrary.Tests.Repositories
{
    public  class RecipeRepositoryTests
    {

        private bool _commitToDatabase = true;


        [Fact]
        public async Task InsertAsync_Success()
        {
            var recipeId = Guid.NewGuid();

            string connectionString = "Data Source=localhost,5050; Initial Catalog=RecipeBook; User Id=sa;Password=P@ssword123;MultipleActiveResultSets=true;TrustServerCertificate=True";

          
            var recipeRepository = new RecipeRepository(new IngredientRepository(), new InstructionRepository(), connectionString);

            using (var scope = new TransactionScope(TransactionScopeAsyncFlowOption.Enabled))
            {
                var rowsAffected = await recipeRepository.InsertAsync(new RecipeEntity()
                {

                    Id = recipeId,
                    Title = "Sinigang na Baboy",
                    Description = "A sour tamarind soup made with pork ribs and vegetables.",
                    Logo = null,
                    CreatedDate = DateTimeOffset.UtcNow,

                    // Ingredients
                    Ingredients = new List<IngredientEntity>()
    {
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 0, Ingredient = "Pork Ribs", Quantity = 1, Unit = "kg" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 1, Ingredient = "Water", Quantity = 2, Unit = "liters" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 2, Ingredient = "Tamarind Soup Mix", Quantity = 1, Unit = "pack" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 3, Ingredient = "Tomatoes (quartered)", Quantity = 3, Unit = "pcs" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 4, Ingredient = "Radish (sliced)", Quantity = 1, Unit = "pc" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 5, Ingredient = "Kangkong (Water Spinach)", Quantity = 1, Unit = "bundle" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 6, Ingredient = "Green Long Chili (Siling Haba)", Quantity = 2, Unit = "pcs" },
        new IngredientEntity { RecipeId = recipeId, OrdinalPosition = 7, Ingredient = "Onion (quartered)", Quantity = 1, Unit = "pc" }
    },

                    // Instructions
                    Instructions = new List<InstructionEntity>()
    {
        new InstructionEntity { RecipeId = recipeId, OrdinalPosition = 0, Instruction = "Boil water in a pot. Add pork ribs, onions, and tomatoes. Simmer for 45 minutes until meat is tender." },
        new InstructionEntity { RecipeId = recipeId, OrdinalPosition = 1, Instruction = "Add the tamarind soup mix and the green long chili. Stir well." },
        new InstructionEntity { RecipeId = recipeId, OrdinalPosition = 2, Instruction = "Add the radish and cook for about 3-5 minutes." },
        new InstructionEntity { RecipeId = recipeId, OrdinalPosition = 3, Instruction = "Add the kangkong (leaves and stalks), cover the pot, and turn off the heat. Let it steam for 2 minutes." },
        new InstructionEntity { RecipeId = recipeId, OrdinalPosition = 4, Instruction = "Serve hot with fish sauce (patis) on the side." }
    }
                });

                if (_commitToDatabase)
                {
                    scope.Complete();
                }

                Assert.True(rowsAffected > 0);
            }

         

           
        }
    }
}
