import { Link, useLocation } from 'react-router-dom';
import { FiFileText, FiBarChart2, FiPieChart, FiSettings } from 'react-icons/fi';

const sidebarItems = [
  { label: 'Contracts', to: '/dashboard', icon: <FiFileText /> },
  { label: 'Insights', to: '#', icon: <FiBarChart2 /> },
  { label: 'Reports', to: '#', icon: <FiPieChart /> },
  { label: 'Settings', to: '#', icon: <FiSettings /> }
];

const Sidebar = () => {
  const location = useLocation();
  return (
    <div className="w-64 h-screen bg-gray-800 text-white px-4 py-6 shadow-lg flex flex-col space-y-6">
      <h2 className="text-2xl font-extrabold mb-8 tracking-tight">SaaS Dashboard</h2>
      <nav className="flex-1">
        {sidebarItems.map(({ label, to, icon }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={label}
              to={to}
              className={`flex items-center gap-3 py-2 px-3 mb-2 rounded-lg transition-colors text-base font-medium
                ${active
                  ? 'bg-gray-200 text-gray-900'
                  : 'hover:bg-gray-200 hover:text-gray-900 text-gray-200/90'}
              `}
            >
              <span className="text-xl">{icon}</span> {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
