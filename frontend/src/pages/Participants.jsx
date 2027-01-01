import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function Participants() {
  const { id } = useParams();
  const [participants,setParticipants] = useState([]);
  const [event,setEvent] = useState(null);
  useEffect(() => { api.get(`/events/${id}`).then(({data}) => setEvent(data)); api.get(`/registrations/event/${id}`).then(({data}) => setParticipants(data)); }, [id]);
  const remove = async (studentId) => {
    await api.delete(`/registrations/event/${id}/student/${studentId}`);
    setParticipants(participants.filter((item) => item.studentId._id !== studentId));
  };
  return <main className="mx-auto max-w-5xl px-4 py-10 lg:px-8"><Link to="/admin/events" className="text-sm font-semibold text-indigo-600">← Back to events</Link><h1 className="mt-3 text-3xl font-bold">{event?.title || 'Participants'}</h1><div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-500"><tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Registered</th><th className="p-4">Status</th><th className="p-4">Actions</th></tr></thead><tbody>{participants.map((item) => <tr key={item._id} className="border-b last:border-0"><td className="p-4 font-semibold">{item.studentId.name}</td><td className="p-4">{item.studentId.email}</td><td className="p-4">{new Date(item.registeredAt).toLocaleDateString()}</td><td className="p-4"><span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">Registered</span></td><td className="p-4"><button onClick={() => remove(item.studentId._id)} className="font-semibold text-red-600 hover:text-red-800">Remove</button></td></tr>)}</tbody></table>{!participants.length && <p className="p-10 text-center text-slate-500">No participants registered yet.</p>}</div></main>;
}
