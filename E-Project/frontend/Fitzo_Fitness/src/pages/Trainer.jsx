import { useEffect, useState } from "react";
import API from "../services/api";

export default function Trainer() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await API.get("/admin/users");
      setUsers(data);
    };
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>🧑‍🏫 Trainer Panel</h1>

      <div className="grid">
        {users.map((u) => (
          <div key={u._id} className="card">
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <p>Role: {u.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
