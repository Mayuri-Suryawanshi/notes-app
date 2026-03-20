"use client";

import React, { useEffect, useState } from "react";

type Note = {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  priority: string;
};

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [priority, setPriority] = useState("Low");
  const [search, setSearch] = useState("");

  const fetchNotes = () => {
    fetch("http://127.0.0.1:8000/notes/list/")
      .then(res => res.json())
      .then(setNotes);
  };

  const addNote = async () => {
    const res = await fetch("http://127.0.0.1:8000/notes/create/", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        title,
        description,
        tags: tags.split(","),
        priority,
      }),
    });

    const data = await res.json();
    alert(data.message || data.warning);

    setTitle("");
    setDescription("");
    setTags("");

    fetchNotes();
  };

  const deleteNote = async (id: string) => {
    await fetch(`http://127.0.0.1:8000/notes/delete/${id}/`, {
      method: "DELETE",
    });
    fetchNotes();
  };

  const searchNotes = () => {
    fetch(`http://127.0.0.1:8000/notes/search/?q=${search}`)
      .then(res => res.json())
      .then(setNotes);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const getPriorityColor = (priority: string) => {
    if (priority === "High") return "#ff4d4f";
    if (priority === "Medium") return "#faad14";
    return "#52c41a";
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>
        📘 Resource Notes
      </h1>

      {/* FORM */}
      <div style={{
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} style={inputStyle} />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={inputStyle} />
        <input placeholder="Tags (comma)" value={tags} onChange={e => setTags(e.target.value)} style={inputStyle} />

        <select value={priority} onChange={e => setPriority(e.target.value)} style={inputStyle}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={addNote} style={addBtn}>
          ➕ Add Note
        </button>
      </div>

      {/* SEARCH */}
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={inputStyle} />
        <button onClick={searchNotes} style={searchBtn}>🔍 Search</button>
        <button onClick={fetchNotes} style={resetBtn}>Reset</button>
      </div>

      {/* NOTES GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))",
        gap: "20px"
      }}>
        {notes.map(note => (
          <div key={note._id} style={{
            borderRadius: "10px",
            padding: "15px",
            background: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
          }}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>

            <p style={{ fontSize: "12px", color: "#888" }}>
              {note.tags.join(", ")}
            </p>

            <span style={{
              background: getPriorityColor(note.priority),
              color: "#fff",
              padding: "4px 10px",
              borderRadius: "5px",
              fontSize: "12px"
            }}>
              {note.priority}
            </span>

            <br /><br />

            <button onClick={() => deleteNote(note._id)} style={deleteBtn}>
              🗑 Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 STYLES */

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const addBtn = {
  padding: "10px",
  background: "#1890ff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const searchBtn = {
  padding: "10px",
  marginRight: "10px",
  background: "#722ed1",
  color: "#fff",
  border: "none",
  borderRadius: "6px"
};

const resetBtn = {
  padding: "10px",
  background: "#aaa",
  color: "#fff",
  border: "none",
  borderRadius: "6px"
};

const deleteBtn = {
  padding: "8px",
  background: "#ff4d4f",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};