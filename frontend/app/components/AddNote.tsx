"use client";

import React, { useState } from "react";

type Props = {
  refresh?: () => void;
};

const AddNote: React.FC<Props> = ({ refresh }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addNote = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/notes/create/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          tags: ["frontend"],
          priority: "High",
        }),
      });

      const text = await res.text();   // ✅ important
      console.log("RAW:", text);

      const data = JSON.parse(text);

      alert(data.message || data.error || data.warning);

      setTitle("");
      setDescription("");

      if (refresh) refresh();

    } catch (error) {
      console.error(error);
      alert("Backend connection error ❌");
    }
  };

  return (
    <div>
      <h2>Add Note</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <button onClick={addNote}>Add Note</button>
    </div>
  );
};

export default AddNote;