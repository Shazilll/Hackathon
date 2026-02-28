import axios from 'axios';

// 1. Create the Axios instance with your Backend URL
const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Change this to your live URL after deployment
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Add a Request Interceptor (The "Security Guard")
// This runs BEFORE every request leaves your frontend
API.interceptors.request.use(
  (config) => {
    // Get the token from LocalStorage (saved during login)
    const token = localStorage.getItem('token');

    if (token) {
      // Attach the token to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Add a Response Interceptor (The "Auto-Logout")
// This runs when the backend sends data BACK to you
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the token is expired or invalid (401 Unauthorized)
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      window.location.href = '/login'; // Force user to log in again
    }
    return Promise.reject(error);
  }
);

// 4. Mock the API methods directly to prevent frontend crashes
const MockAPI = {
  get: async (url) => {
    console.log("Mock GET:", url);
    await new Promise(r => setTimeout(r, 500));

    if (url === '/patient/history') {
      return {
        data: [
          {
            _id: "1",
            createdAt: new Date().toISOString(),
            type: "Prescription",
            diagnosis: "Viral Pharyngitis",
            medicines: ["Amoxicillin 500mg", "Ibuprofen 400mg"],
            aiExplanation: "Amoxicillin treats the bacterial infection. Ibuprofen reduces fever and pain."
          },
          {
            _id: "2",
            createdAt: new Date(Date.now() - 864000000).toISOString(),
            type: "Appointment",
            diagnosis: "Routine Checkup"
          }
        ]
      };
    }

    return { data: [] };
  },
  post: async (url, data) => {
    console.log("Mock POST:", url, data);
    await new Promise(r => setTimeout(r, 500));

    if (url === '/ai/diagnose') {
      return {
        data: {
          conditions: "Viral Pharyngitis, Common Cold, Seasonal Allergies",
          riskLevel: "Moderate",
          tests: "Throat swab, Complete Blood Count",
          note: "Rest, hydrate, and take over-the-counter pain relievers. Consult if symptoms worsen."
        }
      };
    }

    return { data: { success: true, message: "Mocked POST Request" } };
  },
  put: async (url, data) => {
    console.log("Mock PUT:", url, data);
    await new Promise(r => setTimeout(r, 500));
    return { data: { success: true } };
  },
  delete: async (url) => {
    console.log("Mock DELETE:", url);
    await new Promise(r => setTimeout(r, 500));
    return { data: { success: true } };
  }
};

// Export the mocked API instead of Axios
export default MockAPI; // API;