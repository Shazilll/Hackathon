import API from './api';

/**
 * Authentication Service
 * Handles Login, Registration, and Profile management
 */
const authService = {
  // Login User
  login: async (credentials) => {
    console.log("Mock Login:", credentials);
    // Fake Admin login
    if (credentials.email.includes("admin")) {
      return { user: { id: "1", name: "Super Admin", role: "Admin", email: credentials.email }, token: "mock-jwt-admin-token" };
    }
    // Fake Doctor login
    if (credentials.email.includes("doctor")) {
      return { user: { id: "2", name: "Dr. Smith", role: "Doctor", email: credentials.email }, token: "mock-jwt-doctor-token" };
    }
    // Fake Patient login defaults
    return { user: { id: "3", name: "John Doe", role: "Patient", email: credentials.email }, token: "mock-jwt-patient-token" };
  },

  // Register New User
  register: async (userData) => {
    console.log("Mock Register:", userData);
    return { message: "User registered successfully (Mocked)" };
  },

  // Logout User
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  },

  // Get Current User Profile
  getProfile: async () => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error("No token (Mocked)");
    // Fake user based on token
    if (token.includes("admin")) return { user: { id: "1", name: "Super Admin", role: "Admin" } };
    if (token.includes("doctor")) return { user: { id: "2", name: "Dr. Smith", role: "Doctor" } };
    return { user: { id: "3", name: "John Doe", role: "Patient" } };
  }
};

export default authService;