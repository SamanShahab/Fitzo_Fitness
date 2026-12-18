import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = async (req, res) => {
  const { token, subscriptionPlan } = req.body;
  
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    const { sub: googleId, name, email, picture } = ticket.getPayload();
    
    let user = await User.findOne({ googleId });
    
    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        profilePic: picture,
        subscriptionPlan: subscriptionPlan || null
      });
    } else if (subscriptionPlan && !user.subscriptionPlan) {
      // If user exists but doesn't have a subscription plan, add it
      user.subscriptionPlan = subscriptionPlan;
      await user.save();
    }
    
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      subscriptionPlan: user.subscriptionPlan,
      profilePic: user.profilePic,
      token: jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30d" })
    });
  } catch (error) {
    res.status(400).json({ message: "Google authentication failed" });
  }
};

export const registerUser = async (req, res) => {
  const { name, email, password, subscriptionPlan } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ 
    name, 
    email, 
    password: hashedPassword,
    subscriptionPlan: subscriptionPlan || null
  });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    subscriptionPlan: user.subscriptionPlan,
    token: jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30d" })
  });
};

export const loginUser = async (req, res) => {
  const { email, password, subscriptionPlan } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    // User not registered
    return res.status(401).json({ message: "User not registered. Please register first." });
  }
  if (await bcrypt.compare(password, user.password)) {
    // If subscription plan is provided and user doesn't have one, add it
    if (subscriptionPlan && !user.subscriptionPlan) {
      user.subscriptionPlan = subscriptionPlan;
      await user.save();
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      subscriptionPlan: user.subscriptionPlan,
      token: jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "30d" })
    });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};
