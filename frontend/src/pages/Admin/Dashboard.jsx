import React from 'react';
import { 
  Users, 
  UserCheck, 
  CalendarCheck, 
  TrendingUp, 
  Activity 
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  // Mock Data for Analytics (Mandatory for Final Hackathon)
  const appointmentData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [
      {
        label: 'Weekly Appointments',
        data: [12, 19, 15, 22, 28, 10],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const revenueData = {
    labels: ['Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Revenue (Simulated)',
        data: [3000, 4500, 4200, 5800],
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
      },
    ],
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Admin Control Center</h1>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          SaaS Plan: Pro
        </span>
      </div>

      {/* Stats Overview Grid - Mandatory Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={<Users size={24}/>} title="Total Patients" value="1,482" color="text-blue-600" />
        <StatCard icon={<UserCheck size={24}/>} title="Total Doctors" value="12" color="text-green-600" />
        <StatCard icon={<CalendarCheck size={24}/>} title="Appointments" value="48" color="text-purple-600" />
        <StatCard icon={<TrendingUp size={24}/>} title="Revenue" value="$12,500" color="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Analytics Chart 1: Monthly Appointments */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center">
            <Activity className="mr-2 text-blue-500" size={20} />
            Appointment Trends
          </h3>
          <Line data={appointmentData} />
        </div>

        {/* Analytics Chart 2: Revenue/Growth */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">Financial Overview (Simulated)</h3>
          <Bar data={revenueData} />
        </div>
      </div>

      {/* System Monitoring Section */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-700 mb-4">Monitor System Usage</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b">
                <th className="pb-3 font-medium">User Role</th>
                <th className="pb-3 font-medium">Activity</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              <tr className="border-b last:border-0">
                <td className="py-4 font-medium text-gray-800">Dr. Sarah Smith</td>
                <td className="py-4">Added new diagnosis</td>
                <td className="py-4">2 mins ago</td>
                <td className="py-4 text-green-500">Active</td>
              </tr>
              <tr className="border-b last:border-0">
                <td className="py-4 font-medium text-gray-800">Receptionist Mike</td>
                <td className="py-4">Booked Appointment #429</td>
                <td className="py-4">15 mins ago</td>
                <td className="py-4 text-green-500">Active</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Reusable Stat Card Component
const StatCard = ({ icon, title, value, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className={`mb-4 ${color}`}>{icon}</div>
    <p className="text-sm text-gray-500 font-medium">{title}</p>
    <h2 className="text-2xl font-bold text-gray-800 mt-1">{value}</h2>
  </div>
);

export default AdminDashboard;