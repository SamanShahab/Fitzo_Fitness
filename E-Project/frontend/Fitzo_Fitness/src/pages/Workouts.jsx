import { useEffect, useState } from "react";
import API from "../services/api";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState({ exercise: "", sets: "", reps: "", weight: "", category: "" });
  const [aiSuggestion, setAiSuggestion] = useState("");

  const fetchWorkouts = async () => {
    const { data } = await API.get("/workouts");
    setWorkouts(data);
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/workouts", form);
    setForm({ exercise: "", sets: "", reps: "", weight: "", category: "" });
    fetchWorkouts();
  };

  const deleteWorkout = async (id) => {
    await API.delete(`/workouts/${id}`);
    fetchWorkouts();
  };

  const getAISuggestion = async () => {
    const { data } = await API.post("/workouts/ai/suggest", { goal: "muscle gain" });
    setAiSuggestion(data.suggestion);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🏋️ Workouts</h1>

      <div className="card">
        <h3>Add Workout</h3>
        <form onSubmit={handleSubmit}>
          <input placeholder="Exercise" value={form.exercise} onChange={(e) => setForm({ ...form, exercise: e.target.value })} />
          <input placeholder="Sets" value={form.sets} onChange={(e) => setForm({ ...form, sets: e.target.value })} />
          <input placeholder="Reps" value={form.reps} onChange={(e) => setForm({ ...form, reps: e.target.value })} />
          <input placeholder="Weight" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <button>Add Workout</button>
        </form>
      </div>

      <div className="card">
        <button onClick={getAISuggestion}>🤖 Get AI Workout Suggestion</button>
        {aiSuggestion && <p><strong>AI Suggestion:</strong> {aiSuggestion}</p>}
      </div>

      <div className="grid">
        {workouts.map((w) => (
          <div key={w._id} className="card">
            <h4>{w.exercise}</h4>
            <p>{w.sets} x {w.reps} — {w.weight}kg</p>
            <p>Category: {w.category}</p>
            <button onClick={() => deleteWorkout(w._id)}>❌ Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
