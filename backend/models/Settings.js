const mongoose = require('mongoose');

const ApiKeySchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  lastUsed: Date,
  isActive: { type: Boolean, default: true }
});

const StaffMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, default: 'Active' },
  lastActive: { type: String, default: 'Never' },
  initials: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

const SettingsSchema = new mongoose.Schema({
  general: {
    gymName: String,
    contactEmail: String,
    phoneNumber: String,
    website: String,
    address: String,
    timeZone: String,
    dateFormat: String,
    measurementSystem: String,
    maintenanceMode: Boolean,
    operatingHours: {
      weekday: String,
      saturday: String,
      sunday: String
    }
  },
  appearance: {
    theme: { type: String, default: 'dark' },
    primaryColor: { type: String, default: '#00d9ff' },
    secondaryColor: { type: String, default: '#00ff9d' },
    animationsEnabled: { type: Boolean, default: true },
    welcomeMessage: { type: Boolean, default: true },
    defaultDashboard: { type: String, default: 'Analytics Dashboard' },
    logo: String
  },
  notifications: {
    emailNewMembers: Boolean,
    emailRenewals: Boolean,
    emailBookings: Boolean,
    emailSystemAlerts: Boolean,
    inAppUpdates: Boolean,
    inAppSound: Boolean,
    notificationSound: String,
    smsReminders: Boolean,
    smsPromotions: Boolean,
    smsSenderId: String
  },
  api: {
    enabled: { type: Boolean, default: true },
    rateLimit: { type: Number, default: 120 },
    baseUrl: { type: String, default: 'https://api.fittrack.com/v1' },
    keys: [ApiKeySchema]
  },
  staffMembers: [StaffMemberSchema]
}, { timestamps: true });

module.exports = mongoose.model('Settings', SettingsSchema);
