require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');

(async () => {
  await connectDB();
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env');
  if (password.length < 6) throw new Error('ADMIN_PASSWORD must be at least 6 characters');

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    existing.name = 'Campus Administrator';
    existing.email = normalizedEmail;
    existing.password = password;
    existing.role = 'admin';
    await existing.save();
    console.log(`Administrator account updated: ${normalizedEmail}`);
  } else {
    await User.create({ name: 'Campus Administrator', email: normalizedEmail, password, role: 'admin' });
    console.log(`Administrator account created: ${normalizedEmail}`);
  }
  process.exit(0);
})().catch((error) => { console.error(error.message); process.exit(1); });
