require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./db');
const uploadRoutes = require('./routes/upload');
const { app: appConfig } = require('./config');
const { errorHandler, requestLogger } = require('./middleware');

const app = express();

// Middleware
app.use(requestLogger);
app.use(cors({ origin: appConfig.FRONTEND_URL }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', uploadRoutes);

// Error handling
app.use(errorHandler);

// Initialize and start server
(async () => {
  try {
    await connectDB();
    app.listen(appConfig.PORT, () => {
      console.log(`Server is running on port ${appConfig.PORT}`);
      console.log(`Environment: ${appConfig.NODE_ENV}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();