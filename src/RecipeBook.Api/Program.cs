using RecipeBook.Api.Services;
using RecipeBook.ServiceLibrary.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Use the variable Connection from the app.settings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        // Allow the React Frontend to talk to this API
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Register the Repositories (Data Layer)
builder.Services.AddScoped<IIngredientRepository, IngredientRepository>();
builder.Services.AddScoped<IInstructionRepository, InstructionRepository>();
builder.Services.AddScoped<IRecipeRepository>(provider =>
    new RecipeRepository(
        provider.GetRequiredService<IIngredientRepository>(),
        provider.GetRequiredService<IInstructionRepository>(),
        connectionString!
    ));

// Register the Domain (Business Layer)
builder.Services.AddScoped<RecipeBook.ServiceLibrary.Domains.Recipe>();



// For File Upload
builder.Services.AddScoped<IFileStorageService, FileStorageService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//Disabled for Docker Used
//app.UseHttpsRedirection();

app.UseStaticFiles();

// Allow the React CORS
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

app.Run();
