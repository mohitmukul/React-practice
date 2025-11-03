import { useUser } from '../Context/User-Context';
import { ThemeContext } from '../Context/ThemeContext';
import { Toggle } from '../../Day1/Hooks/Dark-mode-toggle';

export function Header() {
  const { user, Logout } = useUser();
  

  return (
    <header className="flex justify-between items-center p-4 bg-gray-400">
      <h1 className="text-xl font-bold text-gray-200">My App</h1>
      <div className="flex items-center gap-4">
    
        {user.isLoggedIn && (
          <>
            <span className="hidden sm:inline text-gray-800 text-bold text-xl">Welcome, {user.name}</span>
            <button
              onClick={Logout}
              className="px-3 py-1 bg-red-500 text-white rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
};

