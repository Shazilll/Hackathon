import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Stethoscope, 
  Settings, 
  History 
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // Define menu items for each role based on Hackathon Requirements
  const menuConfig = {
    Admin: [
      { name: 'Analytics', path: '/admin', icon: LayoutDashboard },
      { name: 'Manage Doctors', path: '/admin/doctors', icon: Stethoscope },
      { name: 'Manage Staff', path: '/admin/staff', icon: Users },
      { name: 'Subscriptions', path: '/admin/plans', icon: Settings },
    ],
    Doctor: [
      { name: 'My Schedule', path: '/doctor', icon: Calendar },
      { name: 'Patient History', path: '/doctor/history', icon: History },
      { name: 'AI Diagnosis', path: '/doctor/diagnosis', icon: Stethoscope },
      { name: 'My Stats', path: '/doctor/stats', icon: LayoutDashboard },
    ],
    Receptionist: [
      { name: 'Daily Schedule', path: '/receptionist', icon: Calendar },
      { name: 'Register Patient', path: '/receptionist/add-patient', icon: Users },
      { name: 'Book Appointment', path: '/receptionist/book', icon: FileText },
    ],
    Patient: [
      { name: 'My Profile', path: '/patient', icon: Users },
      { name: 'Appointments', path: '/patient/history', icon: Calendar },
      { name: 'Prescriptions', path: '/patient/prescriptions', icon: FileText },
    ],
  };

  // Get links for the current user role
  const menuItems = menuConfig[user?.role] || [];

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 bg-white pt-20 transition-transform">
      <div className="h-full overflow-y-auto px-3 pb-4">
        <ul className="space-y-2 font-medium">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center rounded-lg p-3 transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                  <span className="ml-3">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;