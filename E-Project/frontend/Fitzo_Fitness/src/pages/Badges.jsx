import { useEffect, useState } from "react";
import API from "../services/api";

export default function Badges() {
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const fetchBadges = async () => {
      const { data } = await API.get("/badges");
      setBadges(data);
    };
    fetchBadges();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>🏆 Badges & Achievements</h1>
      <div className="grid">
        {badges.map((b) => (
          <div key={b._id} className="card">
            <h3>{b.title}</h3>
            <p>{b.description}</p>
            <p>Earned: {new Date(b.earnedAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

