import Progress from "../models/Progress.js";

export const addProgress = async (req, res) => {
  const progress = await Progress.create({ ...req.body, user: req.user.id });
  res.json(progress);
};

export const getProgress = async (req, res) => {
  const data = await Progress.find({ user: req.user.id });
  res.json(data);
};
