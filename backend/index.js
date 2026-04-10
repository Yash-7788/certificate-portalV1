require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const connectDB = require('./config/db');

const authRoutes        = require('./routes/auth');
const eventRoutes       = require('./routes/events');
const participantRoutes = require('./routes/participants');
const certRoutes        = require('./routes/certificates');

connectDB();

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth',         authRoutes);
app.use('/api/events',       eventRoutes);
app.use('/api/participants',  participantRoutes);
app.use('/api/certificates', certRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));