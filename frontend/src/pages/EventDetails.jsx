import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/useAuth';
import LoadingSpinner from '../components/LoadingSpinner';

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [deadlineStatus, setDeadlineStatus] = useState({ deadline: null, passed: false });
  useEffect(() => { api.get(`/events/${id}`).then(({ data }) => setEvent(data)).catch((err) => setError(err.response?.data?.message || 'Unable to load event')); }, [id]);
  useEffect(() => {
    if (!event?.registrationDeadline) return undefined;
    const deadline = event.registrationDeadline;
    const refreshDeadlineStatus = () => {
      setDeadlineStatus({ deadline, passed: Date.now() >= new Date(deadline).getTime() });
    };
    const initialCheck = setTimeout(refreshDeadlineStatus, 0);
    const interval = setInterval(refreshDeadlineStatus, 30_000);
    return () => {
      clearTimeout(initialCheck);
      clearInterval(interval);
    };
  }, [event?.registrationDeadline]);
  const register = async () => {
    if (!user) return navigate('/login');
    setError(''); setMessage('');
    try { await api.post(`/registrations/${id}`); setMessage('Registration successful!'); setEvent({ ...event, registeredCount: event.registeredCount + 1 }); } catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
  };
  if (!event && !error) return <LoadingSpinner />;
  if (error && !event) return <main className="mx-auto max-w-4xl p-10 text-center text-red-600">{error}</main>;
  const seats = Math.max(0, event.capacity - event.registeredCount);
  const deadlinePassed = deadlineStatus.deadline !== event.registrationDeadline || deadlineStatus.passed;
  return <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8"><div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"><div className="h-52 bg-gradient-to-r from-indigo-600 to-violet-500 p-8 text-white"><span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{event.category}</span><h1 className="mt-16 text-3xl font-bold">{event.title}</h1></div><div className="grid gap-8 p-6 md:grid-cols-3 md:p-8"><div className="md:col-span-2"><h2 className="text-lg font-bold">About this event</h2><p className="mt-3 leading-7 text-slate-600">{event.description}</p></div><aside className="rounded-xl bg-slate-50 p-5"><dl className="space-y-4 text-sm"><div><dt className="text-slate-500">Date</dt><dd className="font-semibold">{new Date(event.date).toLocaleDateString()}</dd></div><div><dt className="text-slate-500">Time</dt><dd className="font-semibold">{event.time}</dd></div><div><dt className="text-slate-500">Venue</dt><dd className="font-semibold">{event.venue}</dd></div><div><dt className="text-slate-500">Deadline</dt><dd className="font-semibold">{new Date(event.registrationDeadline).toLocaleString()}</dd></div><div><dt className="text-slate-500">Available seats</dt><dd className="font-semibold text-indigo-700">{seats} / {event.capacity}</dd></div></dl>{message && <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}{error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}<button onClick={register} disabled={seats === 0 || deadlinePassed} className="mt-5 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">Register now</button></aside></div></div></main>;
}
