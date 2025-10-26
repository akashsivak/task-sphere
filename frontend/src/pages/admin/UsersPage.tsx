import React, { useEffect, useState } from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState("User@123");
  const navigate = useNavigate();

  const fetch = async () => {
    try { const res = await api.get("/users"); setUsers(res.data); } catch (e) { alert("Fetch failed"); }
  };
  useEffect(() => { fetch(); }, []);

  const create = async () => {
    try { await api.post("/users", { name, email, password, role: "user" }); setName(""); setEmail(""); fetch(); }
    catch { alert("Create failed"); }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl mb-4">Admin - Users</h2>
      <div className="mb-4">
        <input placeholder="name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <button onClick={create}>Create</button>
        <button onClick={() => navigate("/admin/tasks")}>Go to Tasks</button>
      </div>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map(u=> <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
