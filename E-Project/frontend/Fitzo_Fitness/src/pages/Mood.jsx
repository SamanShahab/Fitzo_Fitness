import { useEffect, useState } from "react";
import API from "../services/api";

export default function Mood() {
  const [moods, setMoods] = useState([]);
  const [form, setForm] = useState({ mood: "", note: "" });

  const fetchMoods = async () => {
    const { data } = await API.get("/moods");
    setMoods(data);
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/moods", form);
    setForm({ mood: "", note: "" });
    fetchMoods();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🧠 Mental Health Tracker</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <select value={form.mood} onChange={(e) => setForm({ ...form, mood: e.target.value })}>
            <option value="">Select Mood</option>
            <option value="Happy">😊 Happy</option>
            <option value="Motivated">💪 Motivated</option>
            <option value="Stressed">😓 Stressed</option>
            <option value="Sad">😢 Sad</option>
            <option value="Relaxed">😌 Relaxed</option>
          </select>
          <textarea placeholder="Notes" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          <button>Add Mood</button>
        </form>
      </div>

      <div className="grid">
        {moods.map((m) => (
          <div key={m._id} className="card">
            <h4>{m.mood}</h4>
            <p>{m.note}</p>
            <p>{new Date(m.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
