import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import DashboardCard from '../components/DashboardCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api.get('/dashboard/admin')
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load administrator dashboard'))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <LoadingSpinner />;
  if (error) return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><div role="alert" className="rounded-xl bg-red-50 p-5 text-red-700">{error}</div></main>;
  return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div><p className="text-sm font-semibold text-indigo-600">Administration</p><h1 className="mt-1 text-3xl font-bold">Admin dashboard</h1><p className="mt-1 text-slate-500">Manage college events, registrations and participants.</p></div>
      <Link to="/admin/events/create" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700">Create event</Link>
    </div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><DashboardCard label="Total events" value={data.totalEvents} /><DashboardCard label="Registrations" value={data.totalRegistrations} accent="bg-emerald-50 text-emerald-700" /><DashboardCard label="Upcoming events" value={data.upcomingEvents} accent="bg-violet-50 text-violet-700" /><DashboardCard label="Completed events" value={data.completedEvents} accent="bg-amber-50 text-amber-700" /></div>
    <section className="mt-8">
      <h2 className="text-xl font-bold">Administrator tools</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Link to="/admin/events" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-300 hover:shadow-md"><span className="font-bold text-slate-900">Manage events and participants</span><span className="mt-2 block text-sm text-slate-500">Edit or delete events, check registration counts, and view or remove participants.</span></Link>
        <Link to="/events" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-300 hover:shadow-md"><span className="font-bold text-slate-900">View public event directory</span><span className="mt-2 block text-sm text-slate-500">See the event listings students can browse and register for.</span></Link>
      </div>
    </section>
  </main>;
}
