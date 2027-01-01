const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 120 },
  description: { type: String, required: [true, 'Description is required'], trim: true },
  category: { type: String, required: true, enum: ['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar', 'Social'] },
  date: { type: Date, required: [true, 'Event date is required'] },
  time: { type: String, required: [true, 'Event time is required'] },
  venue: { type: String, required: [true, 'Venue is required'], trim: true },
  capacity: { type: Number, required: true, min: 1 },
  registrationDeadline: { type: Date, required: [true, 'Registration deadline is required'] },
  image: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Event', eventSchema);
