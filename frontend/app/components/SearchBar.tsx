"use client";

import { useState } from "react";

export default function SearchBar({ setNotes }: any) {
  const [search, setSearch] = useState("");

  const searchNotes = async () => {
    const res = await fetch(`http://127.0.0.1:8000/notes/search/?q=${search}`);
    const data = await res.json();
    setNotes(data);
  };

  return (
    <div className="card">
      <h2>Search</h2>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." />
      <button onClick={searchNotes}>Search</button>
    </div>
  );
}