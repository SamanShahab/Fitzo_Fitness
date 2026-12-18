import Subscription from "../models/Subscription.js";
import User from "../models/User.js";

// Get user's subscription
export const getSubscription = async (req, res) => {
  const subscription = await Subscription.findOne({ user: req.user.id });
  res.json(subscription || { tier: "Free" });
};

// Upgrade subscription (without payment, just for demo)
export const upgradeSubscription = async (req, res) => {
  const { tier } = req.body;

  let subscription = await Subscription.findOne({ user: req.user.id });
  if (!subscription) {
    subscription = await Subscription.create({
      user: req.user.id,
      tier,
      startDate: new Date(),
      endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
    });
  } else {
    subscription.tier = tier;
    subscription.startDate = new Date();
    subscription.endDate = new Date(new Date().setMonth(new Date().getMonth() + 1));
    subscription.active = true;
    await subscription.save();
  }

  res.json(subscription);
};
