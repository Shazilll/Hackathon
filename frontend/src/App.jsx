import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Context & Security
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoutes';

// Layout Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import DoctorDiagnosis from './pages/Doctor/Diagnosis';
import PatientHistory from './pages/Patient/History';

// Simple Unauthorized Page Component
const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <h1 className="text-4xl font-bold text-red-600">403 - Unauthorized</h1>
    <p className="text-gray-500">You do not have permission to view this page.</p>
    <button onClick={() => window.history.back()} className="mt-4 text-blue-600 underline">Go Back</button>
  </div>
);

const AppLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-50">
    <Navbar />
    <Sidebar />
    <main className="pl-64 pt-16 min-h-screen">
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {children}
      </div>
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AppLayout>
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    {/* Add more admin sub-routes here like /doctors or /billing */}
                  </Routes>
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Doctor Routes */}
          <Route
            path="/doctor/*"
            element={
              <ProtectedRoute allowedRoles={['Doctor']}>
                <AppLayout>
                  <Routes>
                    <Route path="/diagnosis" element={<DoctorDiagnosis />} />
                    {/* Add more doctor sub-routes here */}
                  </Routes>
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Patient Routes */}
          <Route
            path="/patient/*"
            element={
              <ProtectedRoute allowedRoles={['Patient']}>
                <AppLayout>
                  <Routes>
                    <Route path="/history" element={<PatientHistory />} />
                  </Routes>
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Utility Routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;