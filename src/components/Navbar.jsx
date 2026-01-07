
import { useEffect, useState, useRef } from 'react';
import {
  ShoppingCart,
  Search,
  X,
  Menu,
  User,
  Heart,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const searchRef = useRef(null);

  const [openCart, setOpenCart] = useState(false);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const menu = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  /* SEARCH LOGIC */
  useEffect(() => {
    if (!search.trim()) {
      setResults([]);
      return;
    }

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setResults(filtered);
  }, [search]);

  /* CLICK OUTSIDE SEARCH */
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-pink-600">
          Florastore.
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-6">
          {menu.map(item => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? 'text-pink-600 font-medium'
                    : 'text-slate-700 hover:text-pink-500'
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 relative">

          {/* SEARCH */}
          <div ref={searchRef} className="hidden md:block relative w-64">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setShowSearchDropdown(true)}
              placeholder="Search flowers..."
              className="w-full border-b px-2 py-1 outline-none"
            />
            <Search size={18} className="absolute right-1 top-2 text-slate-400" />

            <AnimatePresence>
              {showSearchDropdown && search && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute mt-2 w-full bg-white border rounded-xl shadow-lg z-50"
                >
                  {results.length > 0 ? (
                    results.slice(0, 5).map(p => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        onClick={() => setShowSearchDropdown(false)}
                        className="flex items-center gap-3 p-3 hover:bg-pink-50"
                      >
                        <img
                          src={p.images?.[0]}
                          alt={p.name}
                          className="w-10 h-10 rounded object-cover"
                        />
                        <div>
                          <p className="text-sm font-medium">{p.name}</p>
                          <p className="text-xs text-slate-500">${p.price}</p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="p-3 text-sm text-slate-400">
                      No products found
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* WISHLIST BUTTON */}
          <Link
            to="/wishlist"
            className="relative hover:text-pink-600 transition"
            title="Wishlist"
          >
            <Heart
              size={24}
              className={wishlist.length ? 'text-pink-600' : ''}
            />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* CART BUTTON */}
          <button
            className="relative"
            onClick={() => setOpenCart(true)}
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          <CartDrawer
            open={openCart}
            onClose={() => setOpenCart(false)}
          />

          {/* LOGIN / LOGOUT */}
          {!user ? (
            <Link
              to="/login"
              className="hidden md:inline-block bg-pink-600 text-white px-4 py-2 rounded-full"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="hidden md:inline-block bg-slate-200 px-4 py-2 rounded-full hover:bg-slate-300"
            >
              Logout
            </button>
          )}

          {/* USER MENU */}
          <div className="relative">
            <button onClick={() => setIsUserOpen(!isUserOpen)}>
              <User size={22} />
            </button>

            <AnimatePresence>
              {isUserOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg"
                >
                  <Link to="/profile" className="block px-4 py-2 hover:bg-pink-50">
                    Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 hover:bg-pink-50">
                    Orders
                  </Link>
                  <Link to="/login" className="block px-4 py-2 hover:bg-pink-50">
                    Login
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-white z-40 px-6 pt-20"
          >
            <button
              className="absolute top-5 right-5"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={26} />
            </button>

            <ul className="flex flex-col gap-6 text-lg">
              {menu.map(item => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              {!user ? (
                <Link
                  to="/login"
                  className="bg-pink-600 text-white px-4 py-2 rounded-full"
                >
                  Login
                </Link>
              ) : (
                <button
                  onClick={handleLogout}
                  className="bg-slate-200 px-4 py-2 rounded-full"
                >
                  Logout
                </button>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
