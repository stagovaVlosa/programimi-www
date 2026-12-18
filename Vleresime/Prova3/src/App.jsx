import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";
const budget = 20;
function Card({ item }) {
  return <article className="card">
    <h3>{item.title}</h3>
    <p>{item.category}</p>
    <p>{item.amount} €</p>
  </article>;
}

export default function App() {
  const [category, setCategory] = useState("Të gjitha");
  const shown = selectExpenses(items, category);
  const total = sumExpenses(shown);
  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <label>Kategoria <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
    <output>Totali: {total} €</output>
    <p>{isOver(total, budget) ? "Buxheti u tejkalua" : "Brenda buxhetit"}</p>
    {shown.length === 0 && <p>Nuk ka shpenzime</p>}
    <div className="grid">
      {shown.map((item) => <Card key={item.id} item={item} />)}
    </div>
  </main>;
}
