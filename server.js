require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const tasksRouter = require('./routes/tasks');


const app = express();
const PORT = process.env.PORT || 5000;


// Connect to DB
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/task_manager');


app.use(cors());
app.use(express.json());


app.use('/api/tasks', tasksRouter);


// 404 handler
app.use((req, res) => {
res.status(404).json({ error: 'Not found' });
});


// Global error handler (basic)
app.use((err, req, res, next) => {
console.error(err.stack);
res.status(500).json({ error: 'Internal server error' });
});


app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});