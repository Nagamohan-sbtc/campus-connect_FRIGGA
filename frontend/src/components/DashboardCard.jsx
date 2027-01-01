export default function DashboardCard({ label, value, accent = 'bg-indigo-50 text-indigo-700' }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${accent}`}>{String(value).padStart(2, '0')}</div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}
