import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import authService from '../services/authService';
import { Lock, Mail, Activity, AlertCircle, ArrowRight, ShieldCheck, Stethoscope } from 'lucide-react';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await authService.login(credentials);
      login(data.user, data.token);
    } catch (err) {
      const message = err.response?.data?.message || "Server connection failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">

      {/* LEFT SIDE - Creative Branding & Graphic */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 items-center justify-center p-12 overflow-hidden">

        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 -right-20 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-40 left-20 w-80 h-80 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

          {/* subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTU5LjkgMEgwaC0uMXY2MGguMVYwaC4xdjYwaC4xVjBaIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiIGZpbGwtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg==')] opacity-20"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-white max-w-lg">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl mb-8 border border-white/20 shadow-2xl">
            <Activity className="text-cyan-300" size={40} />
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-300">
              Healthcare Management
            </span>
          </h1>
          <p className="text-lg text-blue-100/80 mb-10 leading-relaxed font-light">
            Streamline your clinic operations, empower doctors with AI diagnostics, and provide seamless experiences for your patients.
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10">
              <div className="bg-cyan-500/20 p-2 rounded-lg text-cyan-300">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-white">Enterprise Security</h4>
                <p className="text-sm text-blue-200/70">HIPAA compliant data architecture</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl backdrop-blur-sm border border-white/10">
              <div className="bg-blue-500/20 p-2 rounded-lg text-blue-300">
                <Stethoscope size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-white">AI-Powered Diagnostics</h4>
                <p className="text-sm text-blue-200/70">Intelligent symptom checker & analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-gray-50/50">
        <div className="w-full max-w-md">

          {/* Mobile Header (Hidden on Desktop) */}
          <div className="lg:hidden text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl mb-4 shadow-xl shadow-blue-200">
              <Activity className="text-white" size={32} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">MediSmart</h2>
            <p className="text-gray-500 mt-2">Sign in to your account</p>
          </div>

          <div className="hidden lg:block mb-10">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h2>
            <p className="text-gray-500 mt-2 text-sm">Please enter your credentials to access the portal.</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-8 p-4 bg-red-50/80 backdrop-blur-sm border border-red-100 text-red-600 rounded-xl flex items-start text-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="mr-3 flex-shrink-0 mt-0.5" size={18} />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">

              {/* Email Input */}
              <div className="group">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative group-focus-within:shadow-md transition-all rounded-xl">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-blue-600 transition-colors z-10">
                    <Mail size={20} strokeWidth={1.5} />
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    value={credentials.email}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 outline-none transition-all placeholder-gray-400 font-medium"
                    placeholder="doctor@medismart.clinic"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="group">
                <div className="flex justify-between items-center mb-2 ml-1 mr-1">
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-widest">
                    Password
                  </label>
                  <a href="#" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative group-focus-within:shadow-md transition-all rounded-xl">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-blue-600 transition-colors z-10">
                    <Lock size={20} strokeWidth={1.5} />
                  </span>
                  <input
                    name="password"
                    type="password"
                    required
                    value={credentials.password}
                    onChange={handleChange}
                    className="block w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900 outline-none transition-all placeholder-gray-400 font-medium tracking-widest"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            {/* Test Credentials Hint */}
            <div className="py-3 px-4 bg-blue-50/50 border border-blue-100 rounded-lg">
              <p className="text-xs text-blue-800 flex flex-col gap-1">
                <span className="font-semibold text-blue-900 flex items-center gap-1.5"><Info size={14} /> Demo Access:</span>
                <span>• Admin: <span className="font-mono bg-blue-100 px-1 rounded">admin@clinic.com</span></span>
                <span>• Doctor: <span className="font-mono bg-blue-100 px-1 rounded">doctor@clinic.com</span></span>
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="relative w-full overflow-hidden bg-gray-900 hover:bg-black text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center group shadow-xl shadow-gray-200 disabled:opacity-70 disabled:cursor-not-allowed mt-8"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="relative z-10 flex items-center">
                    Sign In to Portal
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </span>
                  {/* Subtle hover gradient effect */}
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account? <a href="#" className="font-semibold text-blue-600 hover:underline">Contact Administrator</a>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

// Helpful Info Icon
const Info = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export default Login;