
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UserDropdown() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!user) return null;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2"
      >
        <User size={22} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg z-50">
          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-pink-50"
          >
            Profile
          </Link>

          <Link
            to="/orders"
            className="block px-4 py-2 hover:bg-pink-50"
          >
            My Orders
          </Link>

          <button
            onClick={logout}
            className="w-full text-left px-4 py-2 hover:bg-pink-50"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
