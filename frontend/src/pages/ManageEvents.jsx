import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ManageEvents() {
  const [events,setEvents] = useState([]);
  const [loading,setLoading] = useState(true);
  const [deleteId,setDeleteId] = useState(null);
  const load = () => api.get('/events').then(({data}) => setEvents(data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const remove = async () => { await api.delete(`/events/${deleteId}`); setDeleteId(null); load(); };
  if (loading) return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><LoadingSpinner /></main>;
  return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><div className="flex justify-between"><h1 className="text-3xl font-bold">Manage events</h1><Link to="/admin/events/create" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">Create event</Link></div><div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="p-4">Event</th><th className="p-4">Date</th><th className="p-4">Registrations</th><th className="p-4">Actions</th></tr></thead><tbody>{events.map((event) => <tr key={event._id} className="border-b last:border-0"><td className="p-4 font-semibold">{event.title}</td><td className="p-4 text-slate-600">{new Date(event.date).toLocaleDateString()}</td><td className="p-4">{event.registeredCount}/{event.capacity}</td><td className="p-4"><div className="flex gap-3"><Link to={`/admin/events/${event._id}/edit`} className="font-semibold text-indigo-600">Edit</Link><Link to={`/admin/events/${event._id}/participants`} className="font-semibold text-slate-700">Participants</Link><button onClick={() => setDeleteId(event._id)} className="font-semibold text-red-600">Delete</button></div></td></tr>)}</tbody></table></div><ConfirmDialog open={Boolean(deleteId)} title="Delete event?" message="This also removes all registrations for the event." onConfirm={remove} onCancel={() => setDeleteId(null)} /></main>;
}
