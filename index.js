require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./connect');
const productRouter = require('./routes/product');
const authRouter = require('./routes/auth');
const cors = require('cors');
const path = require('path');

const port = process.env.PORT || 8000;

connectDB();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/auth', authRouter);
app.use('/', productRouter);

app.listen(port, () => {
    console.log(`Application is up and running on port ${port}`);
});
