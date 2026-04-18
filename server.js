import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { appendBookingToGoogleSheet } from './server/googleSheets.js';

const app = express();
const PORT = process.env.PORT || 4000;
const bookingsFile = path.join(process.cwd(), 'server', 'bookings.json');

function ensureStorage() {
  const dir = path.dirname(bookingsFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(bookingsFile)) {
    fs.writeFileSync(bookingsFile, JSON.stringify([], null, 2), 'utf8');
  }
}

function loadBookings() {
  ensureStorage();
  const raw = fs.readFileSync(bookingsFile, 'utf8');
  return JSON.parse(raw || '[]');
}

function saveBookings(bookings) {
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2), 'utf8');
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/bookings', (req, res) => {
  try {
    const bookings = loadBookings();
    res.json(bookings);
  } catch (error) {
    console.error('Failed to read bookings:', error);
    res.status(500).json({ error: 'Failed to read bookings' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { patientName, age, phone, hospitalName, bedType, symptoms, time } = req.body;
    if (!patientName || !age || !phone || !hospitalName || !bedType) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    const booking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      patientName,
      age,
      phone,
      hospitalName,
      bedType,
      symptoms: symptoms || '',
      time: time || new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    const bookings = loadBookings();
    bookings.push(booking);
    saveBookings(bookings);

    const sheetResult = await appendBookingToGoogleSheet(booking);
    if (!sheetResult.success) {
      console.warn('Google Sheets append failed:', sheetResult.error);
      return res.status(201).json({ booking, warning: 'Booking saved locally but not to Google Sheets' });
    }

    res.status(201).json({ booking, sheet: 'saved' });
  } catch (error) {
    console.error('Failed to save booking:', error);
    res.status(500).json({ error: 'Failed to save booking' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
