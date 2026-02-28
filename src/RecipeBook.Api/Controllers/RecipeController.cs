using Microsoft.AspNetCore.Mvc;
using RecipeBook.Api.Dtos;
using RecipeBook.Api.Services;
using RecipeBook.ServiceLibrary.Domains;
using RecipeBook.ServiceLibrary.Entities;
using System;
using System.Text.Json;
using System.Text.Json.Serialization; 

namespace RecipeBook.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    
    public class RecipeController : Controller
    {
        // for constructor store variables
        private readonly Recipe _recipeDomain;
        private readonly IFileStorageService _fileService;

        //  ADD THIS CONSTRUCTOR
        public RecipeController(Recipe recipeDomain, IFileStorageService fileService)
        {
            _recipeDomain = recipeDomain;
            _fileService = fileService;

        }

        // [Route("")] - GET api/recipe
        // [HttpGet], [HttpPost], [HttpPut], [HttpDelete] - define HTTP methods
        // [Route("something"), HttpGet] - GET api/recipe/something
        // [Route("{id}"), HttpGet] - GET api/recipe/5
        // [Route("{id}"), HttpPut] - PUT api/recipe/5
        // [Route("{id}"), HttpDelete] - DELETE api/recipe/5
        // [Route("{id}"), HttpPost] - POST api/recipe/5
        // [HttpPost("something")] - POST api/recipe/something
        // [HttpPost("/something")] - POST /something (absolute path)
        // [Route("/something")] - GET /something (absolute path)

        // [FromQuery] - get values from query string
        // [FromBody] - get values from request body
        // [FromRoute] - get values from route parameters
        // [FromForm] - get values from form data
        // [FromHeader] - get values from request headers

        [HttpGet] // GET api/recipe
        public async Task<IActionResult> GetAllAsync()
        {
            // Talk to the Domain
            var result = await _recipeDomain.GetAllRecipesAsync();
            return Ok(result);
        }

        [HttpGet("{recipeId}")] //api/recipe/{recipeId} - gets recipe by id
        public async Task<IActionResult> GetOneAsync([FromRoute] Guid recipeId)
        {
            // Talk to the Domain
            var result = await _recipeDomain.GetRecipeByIdAsync(recipeId);

            if (result == null)
            {
                return NotFound();
            }

            return Ok(result);
        }


        //[HttpGet] //api/recipe?pageSize=6&pageNumber=9 - gets recipe in specific page with page size
        //public async Task<IActionResult> GetListAsync([FromQuery]int pageSize,[FromQuery] int pageNumber)
        //{
        //    return Ok(pageSize + " " + pageNumber);
        //}

        [HttpPost("addnewrecipe")]
        public async Task<IActionResult> PostAsync([FromForm] RecipeCreateDto request)
        {
            try
            {
                // Calls the FileStorageService to use the fileupload
                string? logoPath = await _fileService.SaveFileAsync(request.ImageFile, "uploads");

                //  Configure options to allow Case-Insensitive AND Strings-as-Numbers
                var options = new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true,
                    NumberHandling = JsonNumberHandling.AllowReadingFromString
                };

                // Now deserialize using these robust options
                var ingredients = JsonSerializer.Deserialize<List<IngredientEntity>>(request.IngredientsJson, options) ?? new List<IngredientEntity>();
                var instructions = JsonSerializer.Deserialize<List<InstructionEntity>>(request.InstructionsJson, options) ?? new List<InstructionEntity>();

                // Create Entity 
                var newRecipe = new RecipeEntity
                {
                    Id = Guid.NewGuid(),
                    Title = request.Title,
                    Description = request.Description,
                    Logo = logoPath,
                    CreatedDate = DateTime.Now,
                    Ingredients = ingredients,
                    Instructions = instructions
                };

                // Save to Database 
                // Note: Ensure your Domain service uses the repository logic we discussed
                await _recipeDomain.RegisterNewRecipeAsync(newRecipe);

                return Ok(new { Message = "Recipe created!", Id = newRecipe.Id });
            }
            catch (Exception ex)
            {
                // This will now catch other errors without crashing the whole server
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        //[HttpPut] //PUT api/recipe - edit recipe
        //public async Task<IActionResult> PutAsync([FromBody] RecipeEntity recipe)
        //{
        //    return Ok(recipe);
        //}

        [HttpDelete("{recipeId}")] // DELETE api/recipe/{recipeId}
        public async Task<IActionResult> DeleteAsync([FromRoute] Guid recipeId)
        {
            try
            {
                // 1. Call the Domain to delete the recipe
                // (We will create this method in the next step)
                var rowsAffected = await _recipeDomain.DeleteRecipeAsync(recipeId);

                // 2. Check if anything was actually deleted
                if (rowsAffected == 0)
                {
                    return NotFound(new { Message = $"Recipe with ID {recipeId} not found." });
                }

                // 3. Return success
                return Ok(new { Message = "Recipe deleted successfully", Id = recipeId });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

    }
}
