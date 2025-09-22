import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './app/store';
import AddressPage from './pages/AddressPage';
import CourseRegistrationPage from './pages/CourseRegistrationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import AccessControl from './components/AccessControl';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <AccessControl>
          <Routes>
            <Route path="/" element={<UserDashboard />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/address" element={<AddressPage />} />
            <Route path="/courses" element={<CourseRegistrationPage />} />
          </Routes>
        </AccessControl>
      </Router>
    </Provider>
  );
};

export default App;