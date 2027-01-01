const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.getEvents = async (req, res) => {
  const { search, category } = req.query;
  const filter = {};
  if (search) filter.title = { $regex: search, $options: 'i' };
  if (category) filter.category = category;
  const events = await Event.find(filter).populate('createdBy', 'name').sort({ date: 1 });
  const counts = await Registration.aggregate([{ $match: { status: 'registered' } }, { $group: { _id: '$eventId', count: { $sum: 1 } } }]);
  const countMap = new Map(counts.map((item) => [String(item._id), item.count]));
  res.json(events.map((event) => ({ ...event.toObject(), registeredCount: countMap.get(String(event._id)) || 0 })));
};

exports.getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name');
  if (!event) return res.status(404).json({ message: 'Event not found' });
  const registeredCount = await Registration.countDocuments({ eventId: event._id, status: 'registered' });
  res.json({ ...event.toObject(), registeredCount });
};

exports.createEvent = async (req, res) => {
  const event = await Event.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(event);
};

exports.updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
};

exports.deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  await Registration.deleteMany({ eventId: event._id });
  await event.deleteOne();
  res.json({ message: 'Event deleted successfully' });
};
