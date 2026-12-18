const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(passport.initialize());

// MongoDB Connection
let isConnected = false;
const connectDB = async () => {
    if (isConnected) return;
    const envUri = process.env.MONGODB_URI;
    if (!envUri) {
        console.log('No MONGODB_URI found');
        return;
    }
    try {
        await mongoose.connect(envUri, {
            serverSelectionTimeoutMS: 30000,
            socketTimeoutMS: 45000,
            connectTimeoutMS: 30000,
            maxPoolSize: 10,
            family: 4
        });
        isConnected = true;
        console.log('✅ MongoDB Connected Successfully');
    } catch (err) {
        console.log(`❌ MongoDB Connection Error: ${err.message}`);
    }
};

// Connect to DB
connectDB();

// Uploads directory
const uploadDir = '/tmp/uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

// Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif/;
        if (filetypes.test(file.mimetype) && filetypes.test(path.extname(file.originalname).toLowerCase())) {
            return cb(null, true);
        }
        cb(new Error('Only image files are allowed!'));
    }
});

const JWT_SECRET = process.env.JWT_SECRET || 'fitness-tracker-secret-key-2024';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@fittrack.com';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback';

const isGoogleAuthConfigured = () => Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

if (isGoogleAuthConfigured()) {
    const User = require('./models/User');
    const Profile = require('./models/Profile');
    passport.use(new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: GOOGLE_CALLBACK_URL
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const primaryEmail = profile.emails?.[0]?.value?.toLowerCase();
                if (!primaryEmail) return done(null, false);

                let user = await User.findOne({ $or: [{ googleId: profile.id }, { email: primaryEmail }] });
                if (!user) {
                    const role = primaryEmail === ADMIN_EMAIL.toLowerCase() ? 'admin' : 'user';
                    const hashedPassword = await bcrypt.hash(`google-${profile.id}-${Date.now()}`, 10);
                    user = new User({ name: profile.displayName || primaryEmail.split('@')[0], email: primaryEmail, password: hashedPassword, role, googleId: profile.id });
                    await user.save();
                    await Profile.create({ user: user._id, name: user.name });
                } else if (!user.googleId) {
                    user.googleId = profile.id;
                    await user.save();
                }
                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    ));
}

// Auth Middleware
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');
        if (!token) return res.status(401).json({ success: false, error: 'No token provided' });
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId || decoded.id;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: 'Invalid token' });
    }
};

const adminOnly = async (req, res, next) => {
    try {
        const User = require('./models/User');
        const user = await User.findById(req.userId);
        if (!user || user.role !== 'admin') return res.status(403).json({ success: false, error: 'Admin access required' });
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to verify admin access' });
    }
};

// Routes
app.get('/', (req, res) => res.json({ success: true, message: 'Fitness Tracker API is running!' }));
app.get('/api/test', (req, res) => res.json({ success: true, message: 'Server is working!', timestamp: new Date().toISOString() }));

// Google OAuth
app.get('/api/auth/google', (req, res, next) => {
    if (!isGoogleAuthConfigured()) return res.status(500).json({ success: false, error: 'Google auth not configured' });
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

app.get('/api/auth/google/callback', (req, res, next) => {
    if (!isGoogleAuthConfigured()) return res.redirect(`${FRONTEND_URL}/?error=auth_not_configured`);
    passport.authenticate('google', { session: false }, (err, user) => {
        if (err || !user) return res.redirect(`${FRONTEND_URL}/?error=auth_failed`);
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' });
        const params = new URLSearchParams({ accessToken: token, userId: user._id.toString(), name: user.name || '', email: user.email || '', role: user.role || 'user' });
        return res.redirect(`${FRONTEND_URL}/auth/callback?${params.toString()}`);
    })(req, res, next);
});

// Admin routes
app.get('/api/admin/overview', authMiddleware, adminOnly, async (req, res) => {
    try {
        const User = require('./models/User');
        const Profile = require('./models/Profile');
        const totalUsers = await User.countDocuments();
        const memberCount = await User.countDocuments({ role: 'user' });
        const adminCount = await User.countDocuments({ role: 'admin' });
        const recentUsers = await User.find().sort({ createdAt: -1 });
        const profiles = await Profile.find().sort({ dailyCalories: -1 }).populate('user', 'name email role');
        res.json({ success: true, data: { totalUsers, memberCount, adminCount, recentUsers, profiles, adminEmail: req.user.email } });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to load admin overview' });
    }
});

app.get('/api/admin/dashboard', authMiddleware, adminOnly, async (req, res) => {
    try {
        const User = require('./models/User');
        const Profile = require('./models/Profile');
        const WorkoutNew = require('./models/WorkoutNew');
        const totalUsers = await User.countDocuments();
        const totalWorkouts = await WorkoutNew.countDocuments();
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        const recentUsers = await User.find({ createdAt: { $gte: sevenDaysAgo } }).sort({ createdAt: -1 });
        const activeUsers = recentUsers.length > 0 ? recentUsers.length : Math.floor(totalUsers * 0.7);
        const profiles = await Profile.find().populate('user', 'name email role createdAt').sort({ dailyCalories: -1 });
        const maleCount = await Profile.countDocuments({ gender: 'male' });
        const femaleCount = await Profile.countDocuments({ gender: 'female' });
        res.json({ success: true, data: { totalUsers, activeUsers, totalWorkouts, recentUsers, profiles, genderDistribution: { male: maleCount, female: femaleCount }, adminEmail: req.user.email } });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to load admin dashboard data' });
    }
});

// Import routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const mealRoutes = require('./routes/meals');
const workoutRoutes = require('./routes/workouts');
const runningRoutes = require('./routes/running');
const exerciseRoutes = require('./routes/exercises');
const scheduleRoutes = require('./routes/schedule');
const adminRoutes = require('./routes/admin');
const classRoutes = require('./routes/classes');
const publicApiRoutes = require('./routes/publicApi');
const contactRoutes = require('./routes/contact');

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/running', runningRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin', classRoutes);
app.use('/api/public', publicApiRoutes);
app.use('/api', contactRoutes);

// Error handler
app.use((err, req, res, next) => {
    console.error('Global error:', err);
    res.status(500).json({ success: false, error: err.message || 'Internal server error' });
});

// Start server (local only)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
}

module.exports = app;
