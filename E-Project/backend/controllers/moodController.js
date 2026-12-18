import Mood from "../models/Mood.js";

export const addMood = async (req, res) => {
  const mood = await Mood.create({ ...req.body, user: req.user.id });
  res.json(mood);
};

export const getMoods = async (req, res) => {
  const moods = await Mood.find({ user: req.user.id });
  res.json(moods);
};
