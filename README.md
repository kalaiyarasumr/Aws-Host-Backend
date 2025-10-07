# Mongo Backend

Simple Node.js + Express + MongoDB backend used for practice.

## Quick start

1. Copy `.env.example` to `.env` and update `MONGO_URI` and `PORT`:

   - For local MongoDB:
     MONGO_URI=mongodb://localhost:27017/nodemongodb

   - For Atlas: use the connection string from Atlas and ensure your IP is whitelisted.

2. Install dependencies:

   npm install

3. Start the server:

   npm start

## Project structure

- `server.js` - app entry
- `config/db.js` - MongoDB connection
- `route/userRoutes.js` - API routes
- `config/controllers/userController.js` - route handlers
- `model/User.js` - Mongoose model

## Notes

- Keep secrets out of version control. Use `.env` (already in `.gitignore` if configured) for credentials.
