import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, Activity } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 fixed w-full z-30 top-0">
      <div className="px-3 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            {/* Logo Section */}
            <Link to="/" className="flex ml-2 md:mr-24">
              <Activity className="h-8 w-8 text-blue-600 mr-2" />
              <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap text-gray-800">
                MediSmart SaaS [cite: 3]
              </span>
            </Link>
          </div>

          <div className="flex items-center">
            {user && (
              <div className="flex items-center ml-3">
                <div className="text-right mr-4 hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">
                    {user.role} 
                  </p>
                </div>
                
                {/* User Profile Icon */}
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 mr-4">
                  <User size={20} />
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded-lg transition-colors duration-200 text-sm font-medium"
                >
                  <LogOut size={18} className="mr-2" />
                  Logout 
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;