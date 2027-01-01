import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import EventForm from '../components/EventForm';

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form,setForm] = useState(null);
  const [error,setError] = useState('');
  useEffect(() => { api.get(`/events/${id}`).then(({data}) => setForm({...data,date:data.date?.slice(0,10),registrationDeadline:data.registrationDeadline?.slice(0,16).replace('Z','')})); }, [id]);
  const submit = async (e) => { e.preventDefault(); setError('');
    try { await api.put(`/events/${id}`,{...form,capacity:Number(form.capacity)}); navigate('/admin/events'); } catch (err) { setError(err.response?.data?.message || 'Unable to update event'); }
  };
  if (!form) return null;
  return <main className="mx-auto max-w-4xl px-4 py-10 lg:px-8"><h1 className="mb-6 text-3xl font-bold">Edit event</h1>{error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}<EventForm form={form} setForm={setForm} onSubmit={submit} submitLabel="Save changes" /></main>;
}
