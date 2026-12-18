import { useEffect, useState } from "react";
import API from "../services/api";

export default function Progress() {
  const [progress, setProgress] = useState([]);
  const [form, setForm] = useState({ weight: "", bodyFat: "", muscleMass: "", notes: "" });

  const fetchProgress = async () => {
    const { data } = await API.get("/progress");
    setProgress(data);
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/progress", form);
    setForm({ weight: "", bodyFat: "", muscleMass: "", notes: "" });
    fetchProgress();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>📈 Progress</h1>

      <div className="card">
        <h3>Add Progress</h3>
        <form onSubmit={handleSubmit}>
          <input placeholder="Weight (kg)" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
          <input placeholder="Body Fat %" value={form.bodyFat} onChange={(e) => setForm({ ...form, bodyFat: e.target.value })} />
          <input placeholder="Muscle Mass" value={form.muscleMass} onChange={(e) => setForm({ ...form, muscleMass: e.target.value })} />
          <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button>Add Progress</button>
        </form>
      </div>

      <div className="grid">
        {progress.map((p) => (
          <div key={p._id} className="card">
            <p><strong>Weight:</strong> {p.weight}kg</p>
            <p><strong>Fat:</strong> {p.bodyFat}%</p>
            <p><strong>Muscle:</strong> {p.muscleMass}</p>
            <p>{p.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
