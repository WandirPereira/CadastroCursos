# ControleCursos

## Overview
ControleCursos is a full-stack application designed to manage user registrations, addresses, and Udemy course registrations. The application consists of a React frontend and a .NET backend, implementing JWT for authentication and authorization.

## Project Structure
The project is organized into two main parts: the backend and the frontend.

### Backend
The backend is built using .NET and follows a hexagonal architecture. It includes:

- **ControleCursos.Api**: Contains API controllers for handling requests related to authentication, users, addresses, and courses.
- **ControleCursos.Application**: Contains application logic, including services and Data Transfer Objects (DTOs).
- **ControleCursos.Domain**: Contains domain entities and interfaces for repository patterns.
- **ControleCursos.Infrastructure**: Contains data access logic, including Entity Framework configurations, logging, and repository implementations.

### Frontend
The frontend is built using React and includes:

- **Components**: Reusable components for user registration, address registration, course registration, and access control.
- **Pages**: Different pages for user interactions, including login, registration, and dashboards.
- **Redux**: State management using Redux Toolkit for managing application state.

## Features
- User registration and authentication with JWT.
- Address management for users.
- Course registration for Udemy courses.
- Access control to restrict access to certain features based on user roles.

## Technologies Used
- **Frontend**: React, Redux Toolkit, Tailwind CSS, React Router.
- **Backend**: .NET, Entity Framework, AutoMapper, Generic Repository Pattern, JWT for authentication.

## Getting Started
To get started with the project, follow these steps:

### Backend
1. Navigate to the `backend` directory.
2. Restore the NuGet packages using the command:
   ```
   dotnet restore
   ```
3. Apply migrations to create the database:
   ```
   dotnet ef database update
   ```
4. Run the API:
   ```
   dotnet run
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install the dependencies using npm:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.