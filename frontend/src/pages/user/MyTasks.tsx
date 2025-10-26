import React, { useEffect, useState } from "react";
import api from "../../api";

export default function MyTasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [desc, setDesc] = useState("");

  const fetch = async () => { const res = await api.get("/tasks"); setTasks(res.data); };
  useEffect(()=>{ fetch(); }, []);

  const create = async () => {
    try { await api.post("/tasks", { title, description: desc }); setTitle(""); setDesc(""); fetch(); }
    catch { alert("Create failed"); }
  };

  const toggle = async (t:any) => {
    const next = t.status === "done" ? "pending" : "done";
    await api.put(`/tasks/${t.id}`, { title: t.title, description: t.description, assigned_to: t.assigned_to, status: next });
    fetch();
  };

  const remove = async (id:number) => { await api.delete(`/tasks/${id}`); fetch(); };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl mb-4">My Tasks</h2>
      <div className="mb-4">
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input placeholder="desc" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button onClick={create}>Add Task</button>
      </div>
      {tasks.map(t => (
        <div key={t.id} className="border p-2 my-2">
          <h3 className={t.status === "done" ? "line-through" : ""}>{t.title}</h3>
          <p>{t.description}</p>
          <p>Status: {t.status}</p>
          <button onClick={()=>toggle(t)}>Toggle</button>
          <button onClick={()=>remove(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
