"use client";
import { useState } from "react";

export default function Home() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  async function createBlock() {
    const res = await fetch("/api/blocks/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startTime: start, endTime: end, userId: "test-user" }),
    });

    const data = await res.json();
    console.log(data);
    alert("Block created!");
  }

  return (
    <main>
      <h1>Quiet Hours Scheduler</h1>
      <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />
      <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} />
      <button onClick={createBlock}>Save Block</button>
    </main>
  );
}
