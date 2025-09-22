# ControleCursos Backend

## Overview
This project is a backend API for the ControleCursos application, built using .NET. It follows a hexagonal architecture and implements features for user access control, course registration, and address management. The API is designed to interact with a SQL Server database using Entity Framework.

## Project Structure
- **ControleCursos.Api**: Contains the API controllers and configuration.
  - **Controllers**: Handles HTTP requests and responses.
  - **Program.cs**: Entry point of the application.
  - **Startup.cs**: Configures services and middleware.
  - **appsettings.json**: Configuration settings for the application.

- **ControleCursos.Application**: Contains application logic and Data Transfer Objects (DTOs).
  - **Dtos**: Represents data structures for users, addresses, and courses.
  - **Services**: Contains business logic for authentication and JWT management.

- **ControleCursos.Domain**: Contains domain entities and repository interfaces.
  - **Entities**: Represents the core data models.
  - **Interfaces**: Defines contracts for repository implementations.

- **ControleCursos.Infrastructure**: Contains data access implementations and logging.
  - **Data**: Manages database context and migrations.
  - **Logging**: Handles error logging.
  - **Mapping**: Configures AutoMapper for DTO mapping.
  - **Repositories**: Implements repository pattern for data access.

## Features
- User registration and authentication with JWT.
- Address management for users.
- Course registration for Udemy courses.
- Error logging and handling.

## Getting Started
1. Clone the repository.
2. Open the solution file `ControleCursos.sln` in your .NET development environment.
3. Configure the connection string in `appsettings.json` to point to your SQL Server database.
4. Run the migrations to create the database schema.
5. Start the API project to begin serving requests.

## Technologies Used
- .NET 6 or higher
- Entity Framework Core
- AutoMapper
- JWT for authentication
- SQL Server

## License
This project is licensed under the MIT License. See the LICENSE file for details.