const { Client } = require('pg');
const config = require('../config');

async function ensureDatabaseExists() {
  const targetDb = config.db.database;

  const client = new Client({
    host: config.db.host,
    port: Number(config.db.port),
    user: config.db.username,
    password: config.db.password,
    database: 'postgres' // connect to default db to check/create target db
  });

  await client.connect();
  try {
    const res = await client.query('SELECT 1 FROM pg_database WHERE datname=$1', [targetDb]);
    if (res.rowCount === 0) {
      await client.query(`CREATE DATABASE "${targetDb}"`);
      console.log(`Created database: ${targetDb}`);
    } else {
      console.log(`Database exists: ${targetDb}`);
    }
  } finally {
    await client.end();
  }
}

module.exports = { ensureDatabaseExists };