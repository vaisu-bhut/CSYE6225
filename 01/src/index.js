const express = require('express');
const morgan = require('morgan');
const winston = require('winston');
const dotenv = require('dotenv');
const { sequelize } = require('./models');
const healthRouter = require('./routes/health');
const { Client } = require('pg');
const ensureDatabaseExists = require('./db/ensureDatabase').ensureDatabaseExists;

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Logging
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  transports: [new winston.transports.Console({ format: winston.format.simple() })]
});

app.use(morgan('combined'));

app.use(express.json());

app.use('/api', healthRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

async function start() {
  try {
    await sequelize.authenticate();
    logger.info('Database connection OK');
                                                         
    await sequelize.sync({ alter: true });
    logger.info('Database synced');
        
    app.listen(PORT, () => {
      logger.info(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start application', err && err.stack ? err.stack : err);
    process.exit(1);
  }
}

(async () => {
    try {
        await ensureDatabaseExists();
    } catch (err) {
        console.error('Failed to ensure database exists:', err.message || err);
        process.exit(1);
    }

    start();
})();