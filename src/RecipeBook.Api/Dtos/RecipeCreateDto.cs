using Microsoft.AspNetCore.Http; 

namespace RecipeBook.Api.Dtos
{
    public class RecipeCreateDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;

       
        public IFormFile? ImageFile { get; set; }

        
        public string IngredientsJson { get; set; } = "[]";
        public string InstructionsJson { get; set; } = "[]";
    }
}