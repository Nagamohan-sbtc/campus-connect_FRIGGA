import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const linkClass = ({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">C</span><span className="font-bold text-slate-900">CampusConnect</span></Link>
        <button type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 md:hidden">{menuOpen ? 'Close' : 'Menu'}</button>
        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/events" className={linkClass}>Events</NavLink>
          {user ? <>
            {user.role === 'admin' ? <NavLink to="/admin" className={linkClass}>Admin</NavLink> : <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>}
            <button onClick={logout} className="ml-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-50">Logout</button>
            {user.role !== 'admin' && <NavLink to="/admin/login" className={linkClass}>Admin</NavLink>}
          </> : <><NavLink to="/admin/login" className={linkClass}>Admin</NavLink><NavLink to="/login" className={linkClass}>Login</NavLink><Link to="/register" className="ml-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Register</Link></>}
        </div>
        <div id="mobile-navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-1 border-b border-slate-200 bg-white p-4 shadow-lg md:hidden`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)} className={linkClass}>Home</NavLink>
          <NavLink to="/events" onClick={() => setMenuOpen(false)} className={linkClass}>Events</NavLink>
          {user ? <>
            {user.role === 'admin' ? <NavLink to="/admin" onClick={() => setMenuOpen(false)} className={linkClass}>Admin dashboard</NavLink> : <><NavLink to="/dashboard" onClick={() => setMenuOpen(false)} className={linkClass}>Student dashboard</NavLink><NavLink to="/admin/login" onClick={() => setMenuOpen(false)} className={linkClass}>Administrator sign in</NavLink></>}
            <button onClick={() => { logout(); setMenuOpen(false); }} className="rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-600 hover:bg-slate-100">Logout</button>
          </> : <><NavLink to="/admin/login" onClick={() => setMenuOpen(false)} className={linkClass}>Administrator sign in</NavLink><NavLink to="/login" onClick={() => setMenuOpen(false)} className={linkClass}>Student login</NavLink><NavLink to="/register" onClick={() => setMenuOpen(false)} className={linkClass}>Student registration</NavLink></>}
        </div>
      </nav>
    </header>
  );
}
