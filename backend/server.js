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
app.use('/uploads', express.static('uploads'));
app.use(passport.initialize());

// MongoDB Connection - Updated syntax
    const connectDB = async () => {
    const localUri = 'mongodb://127.0.0.1:27017/fitness_tracker';
    const envUri = process.env.MONGODB_URI;
    
    if (envUri) {
        try {
            await mongoose.connect(envUri, {
                serverSelectionTimeoutMS: 30000, // 30 seconds
                socketTimeoutMS: 45000, // 45 seconds
                connectTimeoutMS: 30000, // 30 seconds
                maxPoolSize: 10, // Maintain up to 10 socket connections
                family: 4 // Use IPv4, skip trying IPv6
            });
            console.log('✅ MongoDB Connected Successfully (Remote)');
            return;
        } catch (err) {
            console.log(`❌ Remote MongoDB Connection Error: ${err.message}`);
            console.log('⚠️  Attempting fallback to local MongoDB...');
        }
    }

    try {
        await mongoose.connect(localUri);
        console.log('✅ MongoDB Connected Successfully (Local)');
    } catch (err) {
        console.log(`❌ Local MongoDB Connection Error: ${err.message}`);
        console.log('💡 Tip: Make sure MongoDB is installed and running locally (run "mongod" in terminal) OR fix your .env MONGODB_URI');
    }
};

// Wait for MongoDB connection before starting server
connectDB().then(() => {
    // Create uploads directory if it doesn't exist
    const uploadDir = './uploads';
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Configure Multer for file uploads
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    });

    const upload = multer({
        storage: storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
        fileFilter: (req, file, cb) => {
            const filetypes = /jpeg|jpg|png|gif/;
            const mimetype = filetypes.test(file.mimetype);
            const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
            
            if (mimetype && extname) {
                return cb(null, true);
            }
            cb(new Error('Only image files are allowed!'));
        }
    });

    // Import models from separate files
    const User = require('./models/User');
    const Profile = require('./models/Profile');
    const WorkoutNew = require('./models/WorkoutNew');

    const JWT_SECRET = process.env.JWT_SECRET || 'fitness-tracker-secret-key-2024';
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@fittrack.com';
    const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
    const GOOGLE_CALLBACK_URL =
        process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback';

    const isGoogleAuthConfigured = () =>
        Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

    if (isGoogleAuthConfigured()) {
        passport.use(
            new GoogleStrategy(
                {
                    clientID: process.env.GOOGLE_CLIENT_ID || '',
                    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
                    callbackURL: GOOGLE_CALLBACK_URL
                },
                async (accessToken, refreshToken, profile, done) => {
                    try {
                        const primaryEmail = profile.emails?.[0]?.value?.toLowerCase();
                        if (!primaryEmail) {
                            return done(null, false);
                        }

                        let user = await User.findOne({
                            $or: [{ googleId: profile.id }, { email: primaryEmail }]
                        });

                        if (!user) {
                            const role = primaryEmail === ADMIN_EMAIL.toLowerCase() ? 'admin' : 'user';
                            const hashedPassword = await bcrypt.hash(
                                `google-${profile.id}-${Date.now()}`,
                                10
                            );
                            user = new User({
                                name: profile.displayName || primaryEmail.split('@')[0],
                                email: primaryEmail,
                                password: hashedPassword,
                                role,
                                googleId: profile.id
                            });
                            await user.save();

                            await Profile.create({
                                user: user._id,
                                name: user.name
                            });
                        } else if (!user.googleId) {
                            user.googleId = profile.id;
                            if (!user.role && primaryEmail === ADMIN_EMAIL.toLowerCase()) {
                                user.role = 'admin';
                            }
                            await user.save();
                        }

                        return done(null, user);
                    } catch (error) {
                        return done(error, null);
                    }
                }
            )
        );
    }

    // Auth Middleware
    const authMiddleware = async (req, res, next) => {
        try {
            const token = req.header('Authorization')?.replace('Bearer ', '');
            
            if (!token) {
                return res.status(401).json({ success: false, error: 'No token provided' });
            }
            
            const decoded = jwt.verify(token, JWT_SECRET);
            req.userId = decoded.userId || decoded.id;
            next();
        } catch (error) {
            res.status(401).json({ success: false, error: 'Invalid token' });
        }
    };

    const adminOnly = async (req, res, next) => {
        try {
            const user = await User.findById(req.userId);
            if (!user || user.role !== 'admin') {
                return res.status(403).json({ success: false, error: 'Admin access required' });
            }
            req.user = user;
            next();
        } catch (error) {
            res.status(500).json({ success: false, error: 'Failed to verify admin access' });
        }
    };

    // Routes
    app.get('/', (req, res) => {
        res.json({ 
            success: true, 
            message: 'Fitness Tracker API is running!',
            endpoints: {
                auth: {
                    register: 'POST /api/auth/register',
                    login: 'POST /api/auth/login'
                },
                profile: {
                    getProfile: 'GET /api/profile/me',
                    updateProfile: 'POST /api/profiles',
                    uploadImage: 'POST /api/profiles/upload-image',
                    getStats: 'GET /api/profile/stats'
                }
            }
        });
    });

    // Test route
    app.get('/api/test', (req, res) => {
        res.json({ 
            success: true, 
            message: 'Server is working!',
            timestamp: new Date().toISOString()
        });
    });

    // Error handling middleware
    app.use((err, req, res, next) => {
        console.error('Global error:', err);
        res.status(500).json({
            success: false,
            error: err.message || 'Internal server error'
        });
    });

    // Start server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
        console.log(`📁 Uploads directory: ${uploadDir}`);
        console.log('\n🔗 Available Endpoints:');
        console.log('   GET  /api/test - Test server connection');
        console.log('   POST /api/auth/register - Register new user');
        console.log('   POST /api/auth/login - Login user');
        console.log('   GET  /api/profile/me - Get profile (requires token)');
        console.log('   POST /api/profiles - Save/update profile (requires token)');
        console.log('   POST /api/profiles/upload-image - Upload profile image (requires token)');
    });

    // Admin Overview
    app.get('/api/admin/overview', authMiddleware, adminOnly, async (req, res) => {
        try {
            const totalUsers = await User.countDocuments();
            const memberCount = await User.countDocuments({ role: 'user' });
            const adminCount = await User.countDocuments({ role: 'admin' });
            const recentUsers = await User.find().sort({ createdAt: -1 });
            const profiles = await Profile.find().sort({ dailyCalories: -1 }).populate('user', 'name email role');

            res.json({
                success: true,
                data: {
                    totalUsers,
                    memberCount,
                    adminCount,
                    recentUsers,
                    profiles,
                    adminEmail: req.user.email
                }
            });
        } catch (error) {
            console.error('Admin overview error:', error);
            res.status(500).json({ success: false, error: 'Failed to load admin overview' });
        }
    });

    // Admin Dashboard Data
    app.get('/api/admin/dashboard', authMiddleware, adminOnly, async (req, res) => {
        try {
            const totalUsers = await User.countDocuments();
            const totalWorkouts = await WorkoutNew.countDocuments();
            
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            const recentUsers = await User.find({ 
                createdAt: { $gte: sevenDaysAgo } 
            }).sort({ createdAt: -1 });
            
            // Active users (users created in last 7 days or assume 70% of total users are active)
            const activeUsers = recentUsers.length > 0 ? recentUsers.length : Math.floor(totalUsers * 0.7);

            const profiles = await Profile.find()
                .populate('user', 'name email role createdAt')
                .sort({ dailyCalories: -1 });

            // Calculate gender distribution
            const maleCount = await Profile.countDocuments({ gender: 'male' });
            const femaleCount = await Profile.countDocuments({ gender: 'female' });

            // Calculate monthly growth (last 6 months)
            const monthlyGrowthData = [];
            for (let i = 5; i >= 0; i--) {
                const date = new Date();
                date.setMonth(date.getMonth() - i);
                date.setDate(1);
                const count = await User.countDocuments({ createdAt: { $lte: date } });
                monthlyGrowthData.push(count);
            }

            const last7Days = Array.from({ length: 7 }, (_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - (6 - i));
                return d;
            });

            const userCounts = last7Days.map(date => {
                const dateStr = date.toLocaleDateString();
                const count = recentUsers.filter(u => 
                    new Date(u.createdAt).toLocaleDateString() === dateStr
                ).length;
                return count;
            });

            const topMembers = profiles.slice(0, 5).map(profile => ({
                initials: profile.user?.name ? profile.user.name.substring(0, 2).toUpperCase() : "U",
                name: profile.user?.name || "Unknown User",
                membership: profile.user?.role === 'admin' ? 'Admin' : 'Member',
                workouts: Math.floor(Math.random() * 20) + 5,
                calories: profile.dailyCalories ? profile.dailyCalories.toLocaleString() : "N/A",
                progress: Math.floor(Math.random() * 100),
                gradient: "from-blue-500 to-cyan-400"
            }));

            res.json({
                success: true,
                data: {
                    totalUsers,
                    activeUsers,
                    totalWorkouts,
                    recentUsers,
                    profiles,
                    userCounts,
                    last7Days,
                    topMembers,
                    genderDistribution: { male: maleCount, female: femaleCount },
                    monthlyGrowthData,
                    adminEmail: req.user.email
                }
            });
        } catch (error) {
            console.error('Admin dashboard error:', error);
            res.status(500).json({ success: false, error: 'Failed to load admin dashboard data' });
        }
    });

    // Admin: Get all users list - MOVED TO admin.js routes
    // app.get('/api/admin/users', authMiddleware, adminOnly, async (req, res) => {
    //     try {
    //         const users = await User.find().sort({ createdAt: -1 }).lean();
    //         const profiles = await Profile.find().lean();
    //         const profileMap = new Map();
    //         profiles.forEach(p => {
    //             if (p.user) {
    //                 profileMap.set(p.user.toString(), p);
    //             }
    //         });
    //         const data = users.map(user => {
    //             const profile = profileMap.get(user._id.toString());
    //             return profile ? { ...profile, user } : { _id: user._id, user, fitnessGoal: 'Not Set', weight: null };
    //         });
    //         res.json({
    //             success: true,
    //             data
    //         });
    //     } catch (error) {
    //         console.error('Admin get users error:', error);
    //         res.status(500).json({ success: false, error: 'Failed to fetch users' });
    //     }
    // });

    // Google OAuth
    app.get('/api/auth/google', (req, res, next) => {
        if (!isGoogleAuthConfigured()) {
            return res.status(500).json({
                success: false,
                error: 'Google auth is not configured. Set GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET.'
            });
        }
        passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
    });

    app.get('/api/auth/google/callback', (req, res, next) => {
        if (!isGoogleAuthConfigured()) {
            return res.redirect(`${FRONTEND_URL}/?error=auth_not_configured`);
        }

        passport.authenticate('google', { session: false }, (err, user) => {
            if (err || !user) {
                return res.redirect(`${FRONTEND_URL}/?error=auth_failed`);
            }

            const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' });
            const params = new URLSearchParams({
                accessToken: token,
                userId: user._id.toString(),
                name: user.name || '',
                email: user.email || '',
                role: user.role || 'user'
            });

            return res.redirect(`${FRONTEND_URL}/auth/callback?${params.toString()}`);
        })(req, res, next);
    });

    app.get('/api/auth/google/callback/json', (req, res, next) => {
        if (!isGoogleAuthConfigured()) {
            return res.status(500).json({
                success: false,
                error: 'Google auth is not configured.'
            });
        }

        passport.authenticate('google', { session: false }, (err, user) => {
            if (err || !user) {
                return res.status(401).json({
                    success: false,
                    error: 'Google authentication failed.'
                });
            }

            const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '30d' });

            return res.json({
                success: true,
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role || 'user'
                }
            });
        })(req, res, next);
    });

    // Import and use new routes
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
}).catch(err => {
    console.error('Failed to connect to MongoDB:', err);
});

module.exports = app;
