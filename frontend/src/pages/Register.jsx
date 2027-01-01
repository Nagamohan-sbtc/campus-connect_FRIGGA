import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault(); setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    try { await register(form); navigate('/dashboard'); } catch (err) { setError(err.response?.data?.message || 'Unable to create account'); }
  };
  return <main className="mx-auto flex min-h-[calc(100vh-140px)] max-w-md items-center px-4 py-12"><form onSubmit={submit} className="w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-lg">
    <h1 className="text-2xl font-bold">Create student account</h1>
    {error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}
    {['name','email','password'].map((field) => <label key={field} className="mt-4 block text-sm font-semibold capitalize text-slate-700">{field}<input required type={field === 'email' ? 'email' : field === 'password' ? 'password' : 'text'} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 normal-case focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" /></label>)}
    <button disabled={loading} className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{loading ? 'Creating...' : 'Create account'}</button>
    <p className="mt-5 text-center text-sm text-slate-600">Already registered? <Link to="/login" className="font-semibold text-indigo-600 hover:underline">Sign in</Link></p>
  </form></main>;
}
