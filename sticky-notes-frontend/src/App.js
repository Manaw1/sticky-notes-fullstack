import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");

  // FETCH: Ask the backend for all notes when the page loads
  useEffect(() => {
    axios.get('http://localhost:5000/notes')
      .then(res => setNotes(res.data))
      .catch(err => console.log("Fetch error:", err));
  }, []);

  // SAVE: Send a new note to the backend
  const handleSave = () => {
    if (!newNote) return;
    axios.post('http://localhost:5000/notes', { content: newNote })
      .then(() => {
        setNewNote(""); // Clear input
        window.location.reload(); // Refresh to show new data
      })
      .catch(err => console.log("Save error:", err));
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>My Sticky Notes</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)} 
          placeholder="Write something..." 
          style={{ padding: '10px', width: '250px' }}
        />
        <button onClick={handleSave} style={{ padding: '10px', marginLeft: '10px', cursor: 'pointer' }}>
          Save to Database
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {notes.map(note => (
          <div key={note.id} style={{ padding: '20px', background: '#fff9c4', border: '1px solid #fbc02d', borderRadius: '5px', width: '150px' }}>
            {note.content}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;