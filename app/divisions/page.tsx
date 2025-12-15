"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function Divisions() {
  const [rows, setRows] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");

  async function load() {
    setRows((await api.get("/divisions")).data);
  }

  async function add() {
    await api.post("/divisions", { name, budget: Number(budget) });
    setName(""); setBudget("");
    load();
  }

  async function del(id:number) {
    await api.delete(`/divisions/${id}`);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <>
      <h1>Divisions</h1>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
      <input placeholder="Budget" value={budget} onChange={e=>setBudget(e.target.value)}/>
      <button onClick={add}>Add</button>
      <ul>
        {rows.map(r => (
          <li key={r.id}>{r.name} (${r.budget})
            <button onClick={()=>del(r.id)}>X</button>
          </li>
        ))}
      </ul>
    </>
  );
}
