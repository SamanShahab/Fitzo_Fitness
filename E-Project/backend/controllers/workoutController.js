import Workout from "../models/Workout.js";

export const addWorkout = async (req, res) => {
  const workout = await Workout.create({ ...req.body, user: req.user.id });
  res.json(workout);
};

export const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({ user: req.user.id });
  res.json(workouts);
};

export const deleteWorkout = async (req, res) => {
  await Workout.findByIdAndDelete(req.params.id);
  res.json({ message: "Workout deleted" });
};

// 🤖 AI suggestion logic
export const aiWorkoutSuggestion = async (req, res) => {
  const { goal } = req.body;
  let suggestion = "";

  if (goal === "weight loss") {
    suggestion = "30 mins cardio + HIIT + full body circuit";
  } else if (goal === "muscle gain") {
    suggestion = "Upper/Lower split with progressive overload";
  } else {
    suggestion = "Balanced mix of strength and cardio";
  }

  res.json({ suggestion });
};
