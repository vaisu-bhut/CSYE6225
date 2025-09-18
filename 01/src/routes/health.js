const express = require('express');
const router = express.Router();
const { sequelize, HealthCheck } = require('../models');

router.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      service: 'ok',
      database: 'connected'
    });
  } catch (err) {
    res.status(503).json({ service: 'unhealthy', database: 'unreachable' });
  }
});

router.all('/healthz', express.json(), async (req, res) => {
  // Only allow GET
  if (req.method !== 'GET') {
    res.set('Allow', 'GET');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // reject any query parameters
  if (req.query && Object.keys(req.query).length > 0) {
    return res.status(400).json({ error: 'Query parameters are not allowed' });
  }

  // Disallow payloads: if content-length > 0 or body has keys
  const contentLength = parseInt(req.get('content-length') || '0', 10);
  if (contentLength > 0 || (req.body && Object.keys(req.body).length > 0)) {
    return res.status(400).json({ error: 'Request must not contain a payload' });
  }

  try {
    await HealthCheck.create({});
    res.set('Cache-Control', 'no-cache');
    return res.status(200).send();
  } catch (err) {
    res.set('Cache-Control', 'no-cache');
    return res.status(503).send();
  }
});

module.exports = router;