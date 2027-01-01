const Registration = require('../models/Registration');
const Event = require('../models/Event');

exports.registerForEvent = async (req, res) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (new Date(event.registrationDeadline) < new Date()) return res.status(400).json({ message: 'Registration deadline has passed' });
  const count = await Registration.countDocuments({ eventId: event._id, status: 'registered' });
  if (count >= event.capacity) return res.status(400).json({ message: 'This event is full' });
  const existing = await Registration.findOne({ studentId: req.user._id, eventId: event._id });
  if (existing) return res.status(409).json({ message: 'You are already registered for this event' });
  try {
    const registration = await Registration.create({ studentId: req.user._id, eventId: event._id });
    res.status(201).json({ message: 'Registration successful', registration });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'You are already registered for this event' });
    throw error;
  }
};

exports.myRegistrations = async (req, res) => {
  const registrations = await Registration.find({ studentId: req.user._id, status: 'registered' })
    .populate('eventId').sort({ registeredAt: -1 });
  res.json(registrations);
};

exports.eventParticipants = async (req, res) => {
  const event = await Event.findById(req.params.eventId);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  const registrations = await Registration.find({ eventId: event._id, status: 'registered' })
    .populate('studentId', 'name email').sort({ registeredAt: -1 });
  res.json(registrations);
};

exports.cancelRegistration = async (req, res) => {
  const registration = await Registration.findOne({ studentId: req.user._id, eventId: req.params.eventId });
  if (!registration) return res.status(404).json({ message: 'Registration not found' });
  await registration.deleteOne();
  res.json({ message: 'Registration cancelled successfully' });
};

exports.cancelParticipantRegistration = async (req, res) => {
  const registration = await Registration.findOne({
    studentId: req.params.studentId,
    eventId: req.params.eventId
  });
  if (!registration) return res.status(404).json({ message: 'Participant registration not found' });
  await registration.deleteOne();
  res.json({ message: 'Participant registration cancelled successfully' });
};
