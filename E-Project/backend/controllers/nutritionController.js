import Nutrition from "../models/Nutrition.js";

export const addNutrition = async (req, res) => {
  const nutrition = await Nutrition.create({ ...req.body, user: req.user.id });
  res.json(nutrition);
};

export const getNutrition = async (req, res) => {
  const data = await Nutrition.find({ user: req.user.id });
  res.json(data);
};

// 🤖 AI meal planner
export const aiMealPlan = async (req, res) => {
  const { goal } = req.body;
  let plan = "";

  if (goal === "weight loss") {
    plan = "High protein, low carb meals with vegetables";
  } else if (goal === "muscle gain") {
    plan = "High protein, moderate carbs, calorie surplus meals";
  } else {
    plan = "Balanced meals with all macros";
  }

  res.json({ plan });
};
