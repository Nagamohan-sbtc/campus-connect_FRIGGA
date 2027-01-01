import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmDialog from '../components/ConfirmDialog';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [cancelId, setCancelId] = useState(null);
  const load = () => api.get('/dashboard/student').then(({ data }) => setData(data));
  useEffect(() => { load(); }, []);
  const cancel = async () => { await api.delete(`/registrations/${cancelId}`); setCancelId(null); load(); };
  if (!data) return <LoadingSpinner />;
  return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><h1 className="text-3xl font-bold">Welcome, {user.name}</h1><p className="mt-1 text-slate-500">Here are your event registrations.</p><div className="mt-6 grid gap-4 sm:grid-cols-3"><DashboardCard label="Registered events" value={data.registeredCount} /><DashboardCard label="Upcoming" value={data.upcoming.length} accent="bg-emerald-50 text-emerald-700" /><DashboardCard label="Past events" value={data.past.length} accent="bg-violet-50 text-violet-700" /></div>
    <section className="mt-8"><h2 className="text-xl font-bold">Upcoming registrations</h2><div className="mt-4 space-y-3">{data.upcoming.length ? data.upcoming.map((item) => <div key={item._id} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold">{item.eventId.title}</p><p className="text-sm text-slate-500">{new Date(item.eventId.date).toLocaleDateString()} · {item.eventId.venue}</p></div><button onClick={() => setCancelId(item.eventId._id)} className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">Cancel</button></div>) : <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No upcoming registrations.</p>}</div></section>
    <section className="mt-8"><h2 className="text-xl font-bold">Past events</h2><div className="mt-4 space-y-3">{data.past.length ? data.past.map((item) => <div key={item._id} className="rounded-xl border border-slate-200 bg-white p-4"><p className="font-bold">{item.eventId.title}</p><p className="text-sm text-slate-500">{new Date(item.eventId.date).toLocaleDateString()}</p></div>) : <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No past events.</p>}</div></section>
    <ConfirmDialog open={Boolean(cancelId)} title="Cancel registration?" message="This will remove your seat from the event." onConfirm={cancel} onCancel={() => setCancelId(null)} />
  </main>;
}
