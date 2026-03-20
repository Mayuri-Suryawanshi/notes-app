export default function NoteList({ notes }: any) {
  return (
    <div className="card">
      <h2>All Notes</h2>

      {notes.map((note: any) => (
        <div key={note._id} className="note">
          <h3>{note.title}</h3>
          <p>{note.description}</p>
          <p>Priority: {note.priority}</p>
        </div>
      ))}
    </div>
  );
}