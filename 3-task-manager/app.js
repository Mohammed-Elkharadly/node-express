require('dotenv').config();
const express = require('express');
const app = express();
const tasks = require('./routes/tasks');
const PORT = process.env.PORT || 5000;

const connectDB = require('./conections/db');

// connect to mongo DB
connectDB(process.env.MONGO_URI);

// middleware
app.use(express.static('./public'));
app.use(express.json());

// routes
app.use('/api/v1/tasks', tasks);

// app.get('/api/v1/tasks')                - get all tasks
// app.post('/api/v1/tasks')               - create a new task
// app.get('/api/v1/tasks/:id')            - get single task
// app.patch('/api/v1/tasks/:id')          - update spicific task
// app.delete('/api/v1/tasks/:id')         - delete task

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
