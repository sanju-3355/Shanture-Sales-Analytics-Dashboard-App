require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());
app.use(morgan('dev'));

// Connect to DB
connectDB().catch(err => {
  console.error('DB connection failed', err);
  process.exit(1);
});

// Socket.io setup (optional)
let io = null;
try {
  const { Server } = require('socket.io');
  io = new Server(server, { cors: { origin: process.env.CLIENT_URL || '*' } });
  io.on('connection', (socket) => {
    console.log('Client connected', socket.id);
    socket.on('disconnect', () => console.log('Client disconnected', socket.id));
  });
} catch (err) {
  console.log('Socket.io not initialized:', err.message);
}

const dataRoutes = require("./routes/data");
app.use("/api/data", dataRoutes);
app.use("/api/analytics/data", dataRoutes);


// Routes (pass io so controllers can emit events)
const analyticsRouter = require('./routes/analytics')(io);
app.use('/api/analytics', analyticsRouter);

// Reports listing endpoint
const AnalyticsReport = require('./models/AnalyticsReport');
app.get('/api/reports', async (req, res) => {
  try {
    const reports = await AnalyticsReport.find().sort({ generatedAt: -1 }).limit(50);
    res.json(reports);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
