// Smart Spot Parking - Express + MongoDB backend
// Run: node server.js  ->  open http://localhost:3000
// Requires: npm install  (installs express, mongoose, bcryptjs, jsonwebtoken)

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'smartspot_secret_key_2024'; // change in production

// ─── MongoDB Connection ────────────────────────────────────────────────────────
// Default: local MongoDB. To use Atlas, replace the URI:
//   mongodb+srv://<user>:<password>@cluster.mongodb.net/smartspot
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smartspot';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected:', MONGO_URI))
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('Make sure MongoDB is running: mongod');
  });

// ─── Schemas & Models ──────────────────────────────────────────────────────────

const userSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  email:         { type: String, required: true, unique: true, lowercase: true },
  phone:         { type: String, required: true },
  password:      { type: String, required: true },
  walletBalance: { type: Number, default: 850 },
  createdAt:     { type: Date, default: Date.now }
});

const vehicleSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  number:    { type: String, required: true },
  type:      { type: String, enum: ['Car', 'Bike', 'EV'], default: 'Car' },
  color:     { type: String, default: 'White' },
  isDefault: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const slotSchema = new mongoose.Schema({
  slotId:    { type: String, required: true },
  level:     { type: String, enum: ['B1', 'B2', 'B3'], required: true },
  status:    { type: String, enum: ['free', 'occ', 'res', 'ev', 'mine'], default: 'free' },
  type:      { type: String, enum: ['regular', 'ev'], default: 'regular' },
  updatedAt: { type: Date, default: Date.now }
});
// Unique slot per level
slotSchema.index({ slotId: 1, level: 1 }, { unique: true });

const bookingSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slotId:    { type: String, required: true },
  level:     { type: String, required: true },
  vehicle:   { type: String, required: true },
  price:     { type: Number, required: true },
  duration:  { type: Number, required: true },
  status:    { type: String, enum: ['active', 'cancelled', 'completed'], default: 'active' },
  bookedAt:  { type: Date, default: Date.now },
  expiresAt: { type: Date }
});

const transactionSchema = new mongoose.Schema({
  userId:           { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:             { type: String, enum: ['payment', 'topup'], required: true },
  amount:           { type: Number, required: true },
  description:      { type: String },
  relatedBookingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  createdAt:        { type: Date, default: Date.now }
});

const User        = mongoose.model('User', userSchema);
const Vehicle     = mongoose.model('Vehicle', vehicleSchema);
const Slot        = mongoose.model('Slot', slotSchema);
const Booking     = mongoose.model('Booking', bookingSchema);
const Transaction = mongoose.model('Transaction', transactionSchema);

// ─── Seed Slots ───────────────────────────────────────────────────────────────
// Creates 30 slots per level if they don't exist yet
async function seedSlots() {
  const count = await Slot.countDocuments();
  if (count > 0) return;
  const levels = ['B1', 'B2', 'B3'];
  const docs = [];
  levels.forEach(level => {
    for (let i = 1; i <= 30; i++) {
      let status = 'free';
      let type = 'regular';
      if (i % 5 === 0) status = 'occ';
      else if (i % 7 === 0) status = 'res';
      else if (i % 9 === 0) { status = 'ev'; type = 'ev'; }
      docs.push({ slotId: 'A' + i, level, status, type });
    }
  });
  await Slot.insertMany(docs);
  console.log('✅ Seeded 90 parking slots (3 levels × 30 slots)');
}

mongoose.connection.once('open', seedSlots);

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.static(path.join(__dirname)));  // serves HTML files

// JWT auth middleware
function auth(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// ─── Auth Routes ──────────────────────────────────────────────────────────────

// POST /api/signup
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, phone, vehicle, password } = req.body;
    if (!name || !email || !phone || !vehicle || !password)
      return res.status(400).json({ error: 'All fields required' });

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, phone, password: hashed });

    // Save the vehicle they registered with
    await Vehicle.create({ userId: user._id, number: vehicle, type: 'Car', color: 'White', isDefault: true });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, name: user.name, email: user.email, walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    // Demo account
    if (email === 'demo@smartspot.com' && password === 'demo123') {
      let demo = await User.findOne({ email });
      if (!demo) {
        const h = await bcrypt.hash('demo123', 10);
        demo = await User.create({ name: 'Sahithi', email, phone: '9000000000', password: h, walletBalance: 850 });
        await Vehicle.create({ userId: demo._id, number: 'TS 09 AB 1234', type: 'Car', color: 'White', isDefault: true });
      }
      const token = jwt.sign({ id: demo._id, name: demo.name, email: demo.email }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, name: demo.name, email: demo.email, walletBalance: demo.walletBalance });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, name: user.name, email: user.email, walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/me  – get current user profile + wallet balance
app.get('/api/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Slots Routes ─────────────────────────────────────────────────────────────

// GET /api/slots?level=B1
app.get('/api/slots', auth, async (req, res) => {
  try {
    const level = req.query.level || 'B1';
    const slots = await Slot.find({ level });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Bookings Routes ──────────────────────────────────────────────────────────

// GET /api/bookings  – user's active bookings
app.get('/api/bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id, status: 'active' }).sort({ bookedAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/bookings  – create a new booking
app.post('/api/bookings', auth, async (req, res) => {
  try {
    const { slotId, level, vehicle, duration } = req.body;
    const pricemap = { 1: 60, 2: 110, 3: 150, 8: 400 };
    const price = pricemap[parseInt(duration)];
    if (!price) return res.status(400).json({ error: 'Invalid duration' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.walletBalance < price) return res.status(400).json({ error: 'Insufficient wallet balance' });

    const slot = await Slot.findOne({ slotId, level });
    if (!slot) return res.status(404).json({ error: 'Slot not found' });
    if (slot.status === 'occ' || slot.status === 'res' || slot.status === 'mine')
      return res.status(409).json({ error: 'Slot not available' });

    // Release any previous 'mine' slot for this user
    await Slot.updateMany({ status: 'mine' }, { status: 'free', updatedAt: new Date() });

    // Mark new slot as occupied
    slot.status = 'mine';
    slot.updatedAt = new Date();
    await slot.save();

    // Deduct wallet
    user.walletBalance -= price;
    await user.save();

    // Create booking
    const expiresAt = new Date(Date.now() + parseInt(duration) * 3600 * 1000);
    const booking = await Booking.create({
      userId: req.user.id, slotId, level, vehicle, price,
      duration: parseInt(duration), expiresAt
    });

    // Log transaction
    await Transaction.create({
      userId: req.user.id, type: 'payment', amount: price,
      description: `Paid ₹${price} • ${slotId} • ${level}`,
      relatedBookingId: booking._id
    });

    res.json({ booking, walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/bookings/:id  – cancel a booking
app.delete('/api/bookings/:id', auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, userId: req.user.id });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    booking.status = 'cancelled';
    await booking.save();

    // Free the slot
    await Slot.updateOne({ slotId: booking.slotId, level: booking.level }, { status: 'free', updatedAt: new Date() });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Vehicles Routes ──────────────────────────────────────────────────────────

// GET /api/vehicles
app.get('/api/vehicles', auth, async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ userId: req.user.id }).sort({ createdAt: 1 });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/vehicles
app.post('/api/vehicles', auth, async (req, res) => {
  try {
    const { number, type, color } = req.body;
    if (!number) return res.status(400).json({ error: 'Vehicle number required' });
    const vehicle = await Vehicle.create({ userId: req.user.id, number, type: type || 'Car', color: color || 'White' });
    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/vehicles/:id
app.delete('/api/vehicles/:id', auth, async (req, res) => {
  try {
    await Vehicle.deleteOne({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Wallet Routes ────────────────────────────────────────────────────────────

// GET /api/wallet  – returns current balance
app.get('/api/wallet', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('walletBalance');
    res.json({ walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/wallet/topup  – add money
app.post('/api/wallet/topup', auth, async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' });

    const user = await User.findById(req.user.id);
    user.walletBalance += parseInt(amount);
    await user.save();

    await Transaction.create({
      userId: req.user.id, type: 'topup', amount,
      description: `Added ₹${amount} • Wallet top-up`
    });

    res.json({ walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Transactions Routes ──────────────────────────────────────────────────────

// GET /api/transactions
app.get('/api/transactions', auth, async (req, res) => {
  try {
    const txs = await Transaction.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(50);
    res.json(txs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/history  – all bookings (active + cancelled + completed)
app.get('/api/history', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).sort({ bookedAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Dashboard stats ──────────────────────────────────────────────────────────

// GET /api/dashboard
app.get('/api/dashboard', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    const freeSlots = await Slot.countDocuments({ status: 'free' });
    const weekAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000);
    const bookingsThisWeek = await Booking.countDocuments({ userId: req.user.id, bookedAt: { $gte: weekAgo } });
    const vehicles = await Vehicle.find({ userId: req.user.id });
    const monthAgo = new Date(Date.now() - 30 * 24 * 3600 * 1000);
    const spentAgg = await Transaction.aggregate([
      { $match: { userId: user._id, type: 'payment', createdAt: { $gte: monthAgo } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const spentThisMonth = spentAgg[0]?.total || 0;
    const activeBooking = await Booking.findOne({ userId: req.user.id, status: 'active' }).sort({ bookedAt: -1 });
    const upcomingBookings = await Booking.find({ userId: req.user.id, status: 'active' }).sort({ bookedAt: -1 }).limit(5);

    res.json({
      name: user.name,
      walletBalance: user.walletBalance,
      freeSlots,
      bookingsThisWeek,
      vehicleCount: vehicles.length,
      spentThisMonth,
      activeBooking,
      upcomingBookings,
      vehicles
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Smart Spot running at http://localhost:${PORT}`);
  console.log(`📦 MongoDB URI: ${MONGO_URI}`);
});
