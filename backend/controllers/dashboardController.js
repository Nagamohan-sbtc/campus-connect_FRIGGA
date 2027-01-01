const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.adminDashboard = async (req, res) => {
  const now = new Date();
  const [totalEvents, totalRegistrations, upcomingEvents, completedEvents] = await Promise.all([
    Event.countDocuments(),
    Registration.countDocuments({ status: 'registered' }),
    Event.countDocuments({ date: { $gte: now } }),
    Event.countDocuments({ date: { $lt: now } })
  ]);
  res.json({ totalEvents, totalRegistrations, upcomingEvents, completedEvents });
};

exports.studentDashboard = async (req, res) => {
  const now = new Date();
  const registrations = await Registration.find({ studentId: req.user._id, status: 'registered' }).populate('eventId');
  const upcoming = registrations.filter((item) => item.eventId && new Date(item.eventId.date) >= now);
  const past = registrations.filter((item) => item.eventId && new Date(item.eventId.date) < now);
  res.json({ registeredCount: registrations.length, upcoming, past });
};
