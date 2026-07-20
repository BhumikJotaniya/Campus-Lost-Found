import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-navy-700 text-white' : 'text-navy-100 hover:bg-navy-700 hover:text-white'
  }`;

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/browse', label: 'Browse items' },
    { to: '/report', label: 'Report item' },
    ...(isAuthenticated ? [{ to: '/my-posts', label: 'My posts' }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 bg-navy-800 shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-lg font-bold text-navy-900">
            CL
          </span>
          <span className="font-display text-lg font-bold text-white">Campus Lost &amp; Found</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navLinkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <div className="ml-3 flex items-center gap-3 border-l border-navy-600 pl-3">
              <span className="text-sm text-navy-100">Hi, {user?.name?.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn-secondary !border-white !text-white !bg-transparent hover:!bg-navy-700 px-3 py-1.5 text-sm">
                Logout
              </button>
            </div>
          ) : (
            <div className="ml-3 flex items-center gap-2 border-l border-navy-600 pl-3">
              <Link to="/login" className="rounded-md px-3 py-2 text-sm font-medium text-navy-100 hover:bg-navy-700 hover:text-white">
                Login
              </Link>
              <Link to="/register" className="btn-gold px-3 py-1.5 text-sm">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-white md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="text-2xl leading-none">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-navy-700 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={navLinkClass}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="mt-2 rounded-md px-3 py-2 text-left text-sm font-medium text-navy-100 hover:bg-navy-700 hover:text-white"
              >
                Logout ({user?.name?.split(' ')[0]})
              </button>
            ) : (
              <div className="mt-2 flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-navy-100 hover:bg-navy-700 hover:text-white"
                >
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-gold text-center text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
