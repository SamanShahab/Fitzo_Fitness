import { useEffect, useState } from "react";
import API from "../services/api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState("user");

  const fetchUsers = async () => {
    const { data } = await API.get("/admin/users");
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateRole = async (id) => {
    await API.put(`/admin/users/${id}`, { role });
    fetchUsers();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>🧑‍💼 Admin Dashboard</h1>

      <div className="grid">
        {users.map((u) => (
          <div key={u._id} className="card">
            <h3>{u.name}</h3>
            <p>{u.email}</p>
            <p>Current Role: {u.role}</p>
            <select onChange={(e) => setRole(e.target.value)}>
              <option value="user">User</option>
              <option value="trainer">Trainer</option>
              <option value="admin">Admin</option>
            </select>
            <button onClick={() => updateRole(u._id)}>Update Role</button>
          </div>
        ))}
      </div>
    </div>
  );
}
