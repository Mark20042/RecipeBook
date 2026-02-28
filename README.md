# 🍽️ RecipeBook

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![.NET Version](https://img.shields.io/badge/.NET-9.0-purple.svg)
![React Version](https://img.shields.io/badge/React-19.2-blue.svg)

A modern full-stack recipe management application. RecipeBook allows users to create, manage, and explore recipes with a beautiful drag-and-drop enabled user interface and a robust backend.

## ✨ Features

- **Recipe Management**: Create, edit, and organize your favorite recipes.
- **Ingredient & Instruction Tracking**: Keep detailed lists for every recipe.
- **Interactive UI**: Drag-and-drop functionality built with `dnd-kit` for intuitive interaction.
- **Media Support**: Built-in file upload service for recipe images.
- **Modern Stack**: Built with .NET 9.0 and React 19.
- **Fully Containerized**: Ready for deployment with Docker and Docker Compose.

## 🛠️ Tech Stack

### Frontend (`recipe-client`)
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Drag & Drop**: `@dnd-kit`
- **Routing**: React Router DOM v7

### Backend (`src/RecipeBook.Api`)
- **Framework**: ASP.NET Core Web API (.NET 9.0)
- **Data Access**: Dapper (Micro-ORM)
- **Database**: Microsoft SQL Server
- **Architecture**: N-Tier (API, Service Library, Repositories)

## 📂 Project Structure

```text
RecipeBook/
├── src/
│   ├── RecipeBook.Api.......... # ASP.NET Core Web API (Controllers, Services)
│   ├── RecipeBook.ServiceLibrary# Core logic, domain models, Dapper repositories
│   └── RecipeeBook.Main........ # SQL Server Database Project (.sqlproj)
├── recipe-client/.............. # React Frontend Application
├── tests/
│   └── RecipeBook.ServiceLibrary.Tests/ # Unit tests
└── docker-compose.yml.......... # Multi-container orchestration
```

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- [Docker & Docker Compose](https://www.docker.com/)
- [.NET 9.0 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) (for local backend development)
- [Node.js](https://nodejs.org/) & npm (for local frontend development)

### Running with Docker (Recommended)

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/RecipeBook.git
   cd RecipeBook
   ```

2. Start the application using Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

3. The services will be available at:
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:5400
   - **Swagger OpenAPI Docs**: http://localhost:5400/openapi

### Local Development

#### 1. Database Setup
- Publish `RecipeeBook.Main` to a local SQL Server instance or run the database creation scripts.
- Update the `DefaultConnection` string in `appsettings.Development.json` if needed.

#### 2. Running the Backend
```bash
cd src/RecipeBook.Api
dotnet run
```

#### 3. Running the Frontend
```bash
cd recipe-client
npm install
npm run dev
```

## 🧪 Testing

To run the suite of unit tests for the business logic and repositories:

```bash
cd tests/RecipeBook.ServiceLibrary.Tests
dotnet test
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
