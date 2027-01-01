import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login({ adminOnly = false }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login, logout, loading } = useAuth();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const user = await login(form);
      if (adminOnly && user.role !== 'admin') {
        logout();
        setError('This sign-in is for administrator accounts only.');
        return;
      }
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) { setError(err.response?.data?.message || 'Unable to sign in'); }
  };
  return <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center px-4 py-12"><form onSubmit={submit} className="w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-lg">
    <p className="text-sm font-semibold text-indigo-600">{adminOnly ? 'Administrator access' : 'CampusConnect account'}</p>
    <h1 className="mt-1 text-2xl font-bold">{adminOnly ? 'Administrator sign in' : 'Welcome back'}</h1><p className="mt-1 text-sm text-slate-500">{adminOnly ? 'Sign in with the administrator account provisioned for this application.' : 'Sign in to manage your events.'}</p>
    {error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
    {adminOnly && <p className="mt-5 rounded-lg bg-indigo-50 p-4 text-sm text-indigo-900">Administrator accounts are provisioned by the project owner. Contact them if you need access.</p>}
    <label className="mt-6 block text-sm font-semibold text-slate-700">Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" /></label>
    <label className="mt-4 block text-sm font-semibold text-slate-700">Password<input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" /></label>
    <button disabled={loading} className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{loading ? 'Signing in...' : adminOnly ? 'Sign in as administrator' : 'Sign in'}</button>
    {adminOnly ? <p className="mt-5 text-center text-sm text-slate-600"><Link to="/login" className="font-semibold text-indigo-600 hover:underline">Student sign in</Link></p> : <p className="mt-5 text-center text-sm text-slate-600">New student? <Link to="/register" className="font-semibold text-indigo-600 hover:underline">Create account</Link></p>}
  </form></main>;
}
