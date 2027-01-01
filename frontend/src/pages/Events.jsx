import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Events() {
  const [params, setParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const search = params.get('search') || '';
  const category = params.get('category') || '';
  useEffect(() => {
    setLoading(true);
    api.get('/events', { params: { search, category } }).then(({ data }) => setEvents(data)).catch((err) => setError(err.response?.data?.message || 'Unable to load events')).finally(() => setLoading(false));
  }, [search, category]);
  const updateParam = (key, value) => { const next = new URLSearchParams(params); value ? next.set(key, value) : next.delete(key); setParams(next); };
  return <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><h1 className="text-3xl font-bold">Explore events</h1><div className="mt-6 flex flex-col gap-3 sm:flex-row"><input value={search} onChange={(e) => updateParam('search', e.target.value)} placeholder="Search events..." className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 sm:max-w-md" /><select value={category} onChange={(e) => updateParam('category', e.target.value)} className="rounded-lg border border-slate-300 bg-white px-4 py-2.5"><option value="">All categories</option>{['Technical','Cultural','Sports','Workshop','Seminar','Social'].map((item) => <option key={item}>{item}</option>)}</select></div>
    {loading ? <LoadingSpinner /> : error ? <div className="mt-8 rounded-lg bg-red-50 p-4 text-red-700">{error}</div> : events.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{events.map((event) => <EventCard key={event._id} event={event} />)}</div> : <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">No events match your filters.</div>}
  </main>;
}
