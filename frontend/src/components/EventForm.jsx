export default function EventForm({ form, setForm, onSubmit, submitLabel, loading }) {
  const fields = [
    ['title','Title','text'], ['description','Description','textarea'], ['date','Date','date'], ['time','Time','time'],
    ['venue','Venue','text'], ['capacity','Capacity','number'], ['registrationDeadline','Registration deadline','datetime-local'], ['image','Image URL','url']
  ];
  return <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
    {fields.map(([key,label,type]) => <label key={key} className={key === 'description' ? 'md:col-span-2 text-sm font-semibold text-slate-700' : 'text-sm font-semibold text-slate-700'}>{label}{type === 'textarea' ? <textarea required rows="4" value={form[key] || ''} onChange={(e) => setForm({...form,[key]:e.target.value})} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" /> : <input required={key !== 'image'} min={key === 'capacity' ? 1 : undefined} type={type} value={form[key] || ''} onChange={(e) => setForm({...form,[key]:e.target.value})} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100" />}</label>)}
    <label className="text-sm font-semibold text-slate-700">Category<select value={form.category} onChange={(e) => setForm({...form,category:e.target.value})} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5">{['Technical','Cultural','Sports','Workshop','Seminar','Social'].map((item) => <option key={item}>{item}</option>)}</select></label>
    <div className="flex items-end md:col-span-2"><button disabled={loading} className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{loading ? 'Saving...' : submitLabel}</button></div>
  </form>;
}
