# ControleCursos Frontend

## Overview
ControleCursos is a full-stack application that allows users to register, manage addresses, and enroll in courses. The frontend is built using React, Redux Toolkit, and Tailwind CSS, while the backend is developed with .NET Core, utilizing Entity Framework for data access.

## Features
- User Registration: Users can create an account to access the application.
- Address Management: Users can register and manage their addresses.
- Course Registration: Users can enroll in Udemy courses.
- Access Control: The application implements JWT-based authentication for secure access.

## Technologies Used
- **Frontend:**
  - React (JavaScript)
  - Redux Toolkit for state management
  - React Router DOM (version 6 or higher) for routing
  - Tailwind CSS for styling
  - Axios for API calls

- **Backend:**
  - .NET Core Web API
  - Entity Framework Core for database operations
  - AutoMapper for DTO mapping
  - Generic Repository pattern for data access
  - SQL Server for database management

## Project Structure
```
frontend
├── public
│   └── index.html
├── src
│   ├── api
│   │   └── jwtApi.js
│   ├── app
│   │   └── store.js
│   ├── components
│   │   ├── AccessControl.jsx
│   │   ├── AddressForm.jsx
│   │   ├── CourseRegistrationForm.jsx
│   │   └── UserRegistrationForm.jsx
│   ├── features
│   │   ├── accessControl
│   │   │   └── accessControlSlice.js
│   │   ├── address
│   │   │   └── addressSlice.js
│   │   ├── auth
│   │   │   └── authSlice.js
│   │   ├── courses
│   │   │   └── coursesSlice.js
│   │   └── users
│   │       └── usersSlice.js
│   ├── pages
│   │   ├── AddressPage.jsx
│   │   ├── CourseRegistrationPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── UserDashboard.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── index.js
│   └── tailwind.config.js
├── package.json
└── postcss.config.js
```

## Getting Started
1. Clone the repository:
   ```
   git clone <repository-url>
   cd ControleCursos/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Access the application at `http://localhost:3000`.

## Backend Setup
For the backend setup, refer to the `README.md` in the `backend` directory, which contains instructions for setting up the .NET Core Web API, including database migrations and configuration.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.