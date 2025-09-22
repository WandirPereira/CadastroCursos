import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth/';

const jwtApi = {
  login: async (credentials) => {
    const response = await axios.post(`${API_URL}login`, credentials);
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('user');
  },

  register: async (userData) => {
    const response = await axios.post(`${API_URL}register`, userData);
    return response.data;
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user'));
  },

  isAuthenticated: () => {
    const user = jwtApi.getCurrentUser();
    return user && user.token ? true : false;
  }
};

export default jwtApi;