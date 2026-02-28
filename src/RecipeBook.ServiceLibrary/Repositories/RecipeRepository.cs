using Dapper;
using Microsoft.Data.SqlClient;
using RecipeBook.ServiceLibrary.Domains;
using RecipeBook.ServiceLibrary.Entities;


namespace RecipeBook.ServiceLibrary.Repositories
{
    public interface IRecipeRepository
    {
        Task<List<RecipeEntity>> GetAllAsync();
        Task<int> InsertAsync(RecipeEntity entity);

        Task<RecipeEntity?> GetOneAsync(Guid id);

        Task<int> DeleteAsync(Guid id);
    }
    public class RecipeRepository : IRecipeRepository
    {
        private readonly IIngredientRepository _ingredientRepository;
        private readonly IInstructionRepository _instructionRepository;
        private readonly string _connectionString;

        public RecipeRepository(IIngredientRepository ingredientRepository, IInstructionRepository instructionRepository, string connectionString) 
        {
            _ingredientRepository = ingredientRepository;
            _instructionRepository = instructionRepository;
            _connectionString = connectionString;
        }

        public async Task<List<RecipeEntity>> GetAllAsync()
        {
            using (var connection = new SqlConnection(_connectionString))
            {
                await connection.OpenAsync();

                
                var result = await connection.QueryAsync<RecipeEntity>(@"
            SELECT [Id]
                  ,[Title]
                  ,[Description]
                  ,[Logo]
                  ,[CreatedDate]
            FROM [dbo].[Recipes]
            ORDER BY [CreatedDate] DESC");

                return result.ToList();
            }
        }

        public async Task<RecipeEntity?> GetOneAsync(Guid id)
        {
            using (var connection = new SqlConnection(_connectionString))
            {
                await connection.OpenAsync();

                // To search from 3 diff entities
                var sql = @"
                SELECT * FROM [dbo].[Recipes] WHERE Id = @Id;
                SELECT * FROM [dbo].[Ingredients] WHERE RecipeId = @Id ORDER BY OrdinalPosition;
                SELECT * FROM [dbo].[Instructions] WHERE RecipeId = @Id ORDER BY OrdinalPosition;";

                using (var multi = await connection.QueryMultipleAsync(sql, new { Id = id }))
                {
                    //  Get the Main Recipe
                    var recipe = await multi.ReadSingleOrDefaultAsync<RecipeEntity>();

                    // If recipe doesn't exist, return null immediately
                    if (recipe == null) {
                        return null;
                    }

                    // 2. Get the Lists and attach them to the recipe
                    var ingredients = await multi.ReadAsync<IngredientEntity>();
                    var instructions = await multi.ReadAsync<InstructionEntity>();

                    recipe.Ingredients = ingredients.ToList();
                    recipe.Instructions = instructions.ToList();

                    return recipe;
                }
            }
        }

        public async Task<int> DeleteAsync(Guid id)
        {
            using (var connection = new SqlConnection(_connectionString))
            {
                await connection.OpenAsync();

                // Use a transaction to ensure everything is deleted or nothing is
                using (var transaction = await connection.BeginTransactionAsync())
                {
                    try
                    {
                        //  Delete Ingredients (Children)
                        await connection.ExecuteAsync(
                            "DELETE FROM [dbo].[Ingredients] WHERE RecipeId = @Id",
                            new { Id = id },
                            transaction: transaction);

                        // Delete Instructions (Children)
                        await connection.ExecuteAsync(
                            "DELETE FROM [dbo].[Instructions] WHERE RecipeId = @Id",
                            new { Id = id },
                            transaction: transaction);

                        //  Delete the Recipe (Parent)
                        var rowsAffected = await connection.ExecuteAsync(
                            "DELETE FROM [dbo].[Recipes] WHERE Id = @Id",
                            new { Id = id },
                            transaction: transaction);

                        //  Commit changes
                        await transaction.CommitAsync();

                        return rowsAffected;
                    }
                    catch
                    {
                        // If anything goes wrong, undo the changes
                        await transaction.RollbackAsync();
                        throw;
                    }
                }
            }
        }


        public async Task<int> InsertAsync(RecipeEntity entity)
        {
            using (var connection = new SqlConnection(_connectionString))
            {
                await connection.OpenAsync();
                using (var transaction = await connection.BeginTransactionAsync())
                {
                    // Insert the Main Recipe
                    var rowsAffected = await connection.ExecuteAsync(@"
                INSERT INTO [dbo].[Recipes]
                       ([Id]
                       ,[Title]
                       ,[Description]
                       ,[Logo]
                       ,[CreatedDate])
                 VALUES
                       (@Id
                       ,@Title
                       ,@Description
                       ,@Logo
                       ,@CreatedDate)",
                        new
                        {
                            entity.Id,
                            entity.Title,
                            entity.Description,
                            entity.Logo,
                            entity.CreatedDate,
                        }, transaction: transaction);

                 
                    if (entity.Ingredients != null)
                    {
                        foreach (var ing in entity.Ingredients)
                        {
                            ing.RecipeId = entity.Id;
                        }
                        rowsAffected += await _ingredientRepository.InsertAsync(connection, transaction, entity.Ingredients);
                    }

                    if (entity.Instructions != null)
                    {
                        foreach (var inst in entity.Instructions)
                        {
                            inst.RecipeId = entity.Id;
                        }
                        rowsAffected += await _instructionRepository.InsertAsync(connection, transaction, entity.Instructions);
                    }

                    await transaction.CommitAsync();

                    return rowsAffected;
                }
            }
        }


    
        
       
    }
}
