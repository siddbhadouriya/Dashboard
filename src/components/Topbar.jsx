import { useAuth } from '../hooks/useAuth';

const Topbar = () => {
  const { logout } = useAuth();

  return (
    <div className="flex justify-end p-4 bg-gray-100">
      <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
        Logout
      </button>
    </div>
  );
};

export default Topbar;
