const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const connectDB = require('./config/db');
require('dotenv').config();

// --- Basic Setup ---
const app = express();
const server = http.createServer(app);
connectDB(); // Connect to MongoDB

// --- Middleware ---
// CORS middleware allows the frontend (on port 3000) to talk to the backend (on port 5000)
app.use(cors({
    origin: 'http://localhost:3000', // The address of your frontend
    credentials: true, // Allow cookies to be sent
}));
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // Set to true if you're using HTTPS
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
}));

// Passport middleware
require('./config/passport-setup'); // Import passport configuration
app.use(passport.initialize());
app.use(passport.session());

// --- Routes ---
app.use('/auth', require('./routes/auth'));

// --- Socket.IO for Real-time ---
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:3000',
        methods: ['GET', 'POST'],
    },
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    
    // Example: Notify all clients when a user logs in/out
    // You would call this from your auth routes
    // For simplicity, we just log connection/disconnection
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Expose io instance to other parts of the app if needed
app.set('socketio', io);

// --- Start Server ---
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server started on port ${PORT}`));