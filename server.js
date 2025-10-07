const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./route/userRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 5000;

// Connect to DB first, then start the server
connectDB()
	.then(() => {
		app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
	})
	.catch((err) => {
		console.error('Failed to start server due to DB connection error.');
		// Provide a hint for authentication errors
		if (err.message && err.message.toLowerCase().includes('auth')) {
			console.error('MongoDB authentication failed. Check MONGO_URI credentials and IP whitelist (Atlas).');
		}
		process.exit(1);
	});
