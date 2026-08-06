import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FaBars, FaHeart, FaMoon, FaSun, FaTimes, FaUserCircle } from 'react-icons/fa';
import { logout } from '../redux/authSlice';
import { clearWishlist } from '../redux/wishlistSlice';
import { navLinks } from '../data/navLinks';
import { useAuth } from '../hhh/useAuth';
import { useTheme } from '../hhh/useTheme';

const activeClass = ({ isActive }) =>
  `text-sm font-semibold transition ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600 dark:text-slate-300'}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearWishlist());
    setOpen(false);
    navigate('/');
  };

  const links = navLinks.filter((link) => !link.protected || isAuthenticated);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container-pad flex h-16 items-center justify-between">
        <Link to="/" className="text-2xl font-black text-ink dark:text-white">
          Home<span className="text-brand-600">Hub</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={activeClass}>
              {link.label}
            </NavLink>
          ))}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={activeClass}>
              Admin
            </NavLink>
          )}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button className="btn btn-muted h-10 w-10 px-0" onClick={toggleTheme} title="Toggle theme">
            {isDark ? <FaSun /> : <FaMoon />}
          </button>
          {isAuthenticated ? (
            <>
              <Link className="btn btn-muted" to="/wishlist">
                <FaHeart /> Wishlist
              </Link>
              <Link className="btn btn-muted" to="/profile">
                <FaUserCircle /> {user.name.split(' ')[0]}
              </Link>
              <button className="btn btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-muted" to="/login">
                Login
              </Link>
              <Link className="btn btn-primary" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
        <button className="btn btn-muted h-10 w-10 px-0 lg:hidden" onClick={() => setOpen((value) => !value)} title="Menu">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} className={activeClass} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
            <button className="btn btn-muted justify-start" onClick={toggleTheme}>
              {isDark ? <FaSun /> : <FaMoon />} Toggle Theme
            </button>
            {isAuthenticated ? (
              <>
                <Link className="btn btn-muted justify-start" to="/profile" onClick={() => setOpen(false)}>
                  Profile
                </Link>
                <button className="btn btn-primary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link className="btn btn-primary" to="/login" onClick={() => setOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
