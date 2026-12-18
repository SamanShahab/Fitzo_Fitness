import Badge from "../models/Badge.js";

export const getBadges = async (req, res) => {
  const badges = await Badge.find({ user: req.user.id });
  res.json(badges);
};

export const awardBadge = async (req, res) => {
  const badge = await Badge.create({ ...req.body, user: req.user.id });
  res.json(badge);
};
