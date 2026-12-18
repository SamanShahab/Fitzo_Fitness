import { useEffect, useState } from "react";
import API from "../services/api";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState({ imageUrl: "", caption: "" });

  const fetchPhotos = async () => {
    const { data } = await API.get("/photos");
    setPhotos(data);
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/photos", form);
    setForm({ imageUrl: "", caption: "" });
    fetchPhotos();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>📸 Progress Photos</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
          <input placeholder="Caption" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
          <button>Upload Photo</button>
        </form>
      </div>

      <div className="grid">
        {photos.map((p) => (
          <div key={p._id} className="card">
            <img src={p.imageUrl} alt="progress" style={{ width: "100%", borderRadius: 12 }} />
            <p>{p.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
