import Face from "../models/Face.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Save face data
export const registerFace = async (req, res) => {
  const { descriptor } = req.body;

  const face = await Face.create({
    user: req.user.id,
    faceDescriptor: descriptor
  });

  res.json({ message: "Face registered successfully", face });
};

// Verify face
export const verifyFace = async (req, res) => {
  const { descriptor } = req.body;

  const faces = await Face.find().populate("user");

  let matchedUser = null;
  let minDistance = 0.6;

  faces.forEach(face => {
    const distance = euclideanDistance(face.faceDescriptor, descriptor);
    if (distance < minDistance) {
      minDistance = distance;
      matchedUser = face.user;
    }
  });

  if (!matchedUser) {
    return res.status(401).json({ message: "Face not recognized" });
  }

  res.json({
    _id: matchedUser._id,
    name: matchedUser.name,
    email: matchedUser.email,
    role: matchedUser.role,
    token: jwt.sign({ id: matchedUser._id, role: matchedUser.role }, process.env.JWT_SECRET, { expiresIn: "30d" })
  });
};

// Face distance function
const euclideanDistance = (a, b) => {
  return Math.sqrt(a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0));
};
