import { useEffect, useState } from "react";
import API from "../services/api";

export default function Nutrition() {
  const [nutrition, setNutrition] = useState([]);
  const [form, setForm] = useState({ mealType: "", foodItem: "", calories: "", protein: "", carbs: "", fats: "" });
  const [aiMeal, setAiMeal] = useState("");

  const fetchNutrition = async () => {
    const { data } = await API.get("/nutrition");
    setNutrition(data);
  };

  useEffect(() => {
    fetchNutrition();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/nutrition", form);
    setForm({ mealType: "", foodItem: "", calories: "", protein: "", carbs: "", fats: "" });
    fetchNutrition();
  };

  const getAIMeal = async () => {
    const { data } = await API.post("/nutrition/ai/meal", { goal: "weight loss" });
    setAiMeal(data.plan);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🍎 Nutrition</h1>

      <div className="card">
        <h3>Add Meal</h3>
        <form onSubmit={handleSubmit}>
          <input placeholder="Meal Type" value={form.mealType} onChange={(e) => setForm({ ...form, mealType: e.target.value })} />
          <input placeholder="Food Item" value={form.foodItem} onChange={(e) => setForm({ ...form, foodItem: e.target.value })} />
          <input placeholder="Calories" value={form.calories} onChange={(e) => setForm({ ...form, calories: e.target.value })} />
          <input placeholder="Protein" value={form.protein} onChange={(e) => setForm({ ...form, protein: e.target.value })} />
          <input placeholder="Carbs" value={form.carbs} onChange={(e) => setForm({ ...form, carbs: e.target.value })} />
          <input placeholder="Fats" value={form.fats} onChange={(e) => setForm({ ...form, fats: e.target.value })} />
          <button>Add Meal</button>
        </form>
      </div>

      <div className="card">
        <button onClick={getAIMeal}>🤖 Get AI Meal Plan</button>
        {aiMeal && <p><strong>AI Meal Plan:</strong> {aiMeal}</p>}
      </div>

      <div className="grid">
        {nutrition.map((n) => (
          <div key={n._id} className="card">
            <h4>{n.mealType}</h4>
            <p>{n.foodItem}</p>
            <p>{n.calories} kcal | P:{n.protein} C:{n.carbs} F:{n.fats}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
