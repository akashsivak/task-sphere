import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [desc, setDesc] = useState(""); const [assigned, setAssigned] = useState<number | null>(null);

  const fetch = async () => {
    try { const t = await api.get("/tasks"); setTasks(t.data); const u = await api.get("/users"); setUsers(u.data); }
    catch { alert("Fetch error"); }
  };
  useEffect(()=>{ fetch(); }, []);

  const create = async () => {
    try { await api.post("/tasks", { title, description: desc, assigned_to: assigned }); setTitle(""); setDesc(""); setAssigned(null); fetch(); }
    catch { alert("Create failed"); }
  };

  const remove = async (id:number) => { await api.delete(`/tasks/${id}`); fetch(); };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl mb-4">Admin - Tasks</h2>
      <div className="mb-4">
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input placeholder="desc" value={desc} onChange={e=>setDesc(e.target.value)} />
        <select value={assigned ?? ""} onChange={e=>setAssigned(e.target.value ? Number(e.target.value) : null)}>
          <option value="">Assign to (optional)</option>
          {users.map(u=> <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <button onClick={create}>Create Task</button>
      </div>
      <div>
        {tasks.map(t => (
          <div key={t.id} className="border p-2 my-2">
            <h3>{t.title} - {t.status}</h3>
            <p>{t.description}</p>
            <p>Assigned to: {t.assigned_to || "Unassigned"}</p>
            <button onClick={()=>remove(t.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
