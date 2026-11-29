const express = require('express');
const path = require('path');
const { getDb } = require('./db/database');
const employeesRouter = require('./routes/employees');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/employees', employeesRouter);

async function start() {
  try {
    await getDb();
    app.use((req, res) => {
      res.status(404).json({ error: 'Not found' });
    });
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
function shutdown(signal) {
  console.log(`Received ${signal}, shutting down...`);
  if (typeof server !== 'undefined' && server.close) {
    server.close(() => {
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));