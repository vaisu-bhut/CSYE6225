# Health Check Assignment

This repository contains a small assignment: a health check service for a cloud-native application.

What this is
- A simple assignment implementing readiness and liveness health checks for a Node.js service.

Technologies used
- Node.js (>= 18)
- Express
- Sequelize ORM with `pg` (Postgres driver)
- PostgreSQL (database)
- dotenv (for environment variables)
- winston + morgan (logging)

Quick setup
1. Install Node.js 18 or newer.
2. Copy `.env.example` to `.env` and fill in your Postgres connection values.
3. Install dependencies:

	npm install

4. Make sure PostgreSQL is running and the database from `.env` exists.

5. Start the app:

	npm start

Testing the service
- Readiness endpoint (returns JSON status):

	curl http://localhost:3000/api/health

- Liveness endpoint (kube-style; returns only status code / empty body on success):

	curl -i http://localhost:3000/api/healthz

That's it — this is an assignment demonstrating basic health check endpoints and DB bootstrapping for a Node.js service.