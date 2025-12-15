"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function Departments() {
  const [rows, setRows] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [budget, setBudget] = useState("");
  const [division, setDivision] = useState("");

  async function load() {
    setRows((await api.get("/departments")).data);
  }

  async function add() {
    await api.post("/departments", {
      name,
      budget: Number(budget),
      division_id: Number(division)
    });
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <>
      <h1>Departments</h1>
      <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
      <input placeholder="Budget" onChange={e=>setBudget(e.target.value)}/>
      <input placeholder="Division ID" onChange={e=>setDivision(e.target.value)}/>
      <button onClick={add}>Add</button>
      <ul>
        {rows.map(r => <li key={r.id}>{r.name}</li>)}
      </ul>
    </>
  );
}
