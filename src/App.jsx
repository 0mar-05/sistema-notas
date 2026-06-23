import { useState, useEffect } from "react";
import "./App.css";
import NoteForm from "./components/NoteForm";

function App() {

  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes =
      JSON.parse(localStorage.getItem("notes")) || [];

    setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  const addNote = (title, content) => {

    const newNote = {
      id: Date.now(),
      title,
      content
    };

    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {

    const filtered =
      notes.filter(note => note.id !== id);

    setNotes(filtered);
  };

  const editNote = (id) => {

    const note =
      notes.find(note => note.id === id);

    const newTitle =
      prompt("Nuevo título", note.title);

    const newContent =
      prompt("Nuevo contenido", note.content);

    if (!newTitle || !newContent) return;

    const updated =
      notes.map(note =>
        note.id === id
          ? {
              ...note,
              title: newTitle,
              content: newContent
            }
          : note
      );

    setNotes(updated);
  };

  return (
    <div className="container">

      <h1>Sistema de Notas</h1>

      <NoteForm addNote={addNote} />

      <div className="notes">

        {notes.map(note => (

          <div
            key={note.id}
            className="card"
          >
            <h3>{note.title}</h3>

            <p>{note.content}</p>

            <button
              onClick={() =>
                editNote(note.id)
              }
            >
              Editar
            </button>

            <button
              onClick={() =>
                deleteNote(note.id)
              }
            >
              Eliminar
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;