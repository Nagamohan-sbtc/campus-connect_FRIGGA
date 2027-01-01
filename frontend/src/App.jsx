import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ManageEvents from './pages/ManageEvents';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
import Participants from './pages/Participants';

export default function App() {
  return <div className="flex min-h-screen flex-col"><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/admin/login" element={<Login adminOnly />} />
    <Route path="/register" element={<Register />} />
    <Route path="/events" element={<Events />} />
    <Route path="/events/:id" element={<EventDetails />} />
    <Route path="/dashboard" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
    <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/events" element={<ProtectedRoute adminOnly><ManageEvents /></ProtectedRoute>} />
    <Route path="/admin/events/create" element={<ProtectedRoute adminOnly><CreateEvent /></ProtectedRoute>} />
    <Route path="/admin/events/:id/edit" element={<ProtectedRoute adminOnly><EditEvent /></ProtectedRoute>} />
    <Route path="/admin/events/:id/participants" element={<ProtectedRoute adminOnly><Participants /></ProtectedRoute>} />
  </Routes><Footer /></div>;
}
