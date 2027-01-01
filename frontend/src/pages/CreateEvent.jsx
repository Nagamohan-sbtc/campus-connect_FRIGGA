import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import EventForm from '../components/EventForm';

export default function CreateEvent() {
  const navigate = useNavigate();
  const [form,setForm] = useState({ title:'',description:'',category:'Technical',date:'',time:'',venue:'',capacity:30,registrationDeadline:'',image:'' });
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const submit = async (e) => { e.preventDefault(); setLoading(true); setError('');
    try { await api.post('/events',{...form,capacity:Number(form.capacity)}); navigate('/admin/events'); } catch (err) { setError(err.response?.data?.message || 'Unable to create event'); } finally { setLoading(false); }
  };
  return <main className="mx-auto max-w-4xl px-4 py-10 lg:px-8"><h1 className="mb-6 text-3xl font-bold">Create event</h1>{error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}<EventForm form={form} setForm={setForm} onSubmit={submit} submitLabel="Create event" loading={loading} /></main>;
}
