import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between">
        <Link to="/" className="text-white font-bold">
          Milapnet
        </Link>
        <div className="space-x-4">
          {user ? (
            <>
              <Link to={`/profile/${user.id}`} className="text-gray-300 hover:text-white">
                Profile
              </Link>
              <Link to="/matches" className="text-gray-300 hover:text-white">
                Matches
              </Link>
              <Link to="/chat" className="text-gray-300 hover:text-white">
                Chat
              </Link>
              <button onClick={logout} className="text-gray-300 hover:text-white">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-white">
                Login
              </Link>
              <Link to="/signup" className="text-gray-300 hover:text-white">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
