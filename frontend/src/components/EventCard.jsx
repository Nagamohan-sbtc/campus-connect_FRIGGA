import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
  const date = new Date(event.date);
  const seats = Math.max(0, event.capacity - (event.registeredCount || 0));
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="h-40 bg-gradient-to-br from-indigo-500 via-blue-500 to-violet-500 p-5 text-white">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{event.category}</span>
        <p className="mt-12 text-sm font-medium">{date.toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' })}</p>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{event.description}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-slate-500">{event.venue}</span>
          <span className={seats ? 'font-semibold text-emerald-600' : 'font-semibold text-red-600'}>{seats} seats</span>
        </div>
        <Link to={`/events/${event._id}`} className="mt-5 block rounded-lg bg-indigo-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">View details</Link>
      </div>
    </article>
  );
}
