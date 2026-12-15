
import React, { useState } from "react";

import NoteForm from "./NoteForm";
import NoteList from "./NoteList";
import Trash from "./Trash";

import "./component.css";

function App() {
    const [notes, setNotes] = useState([]);
    const [editNote, setEditNote] = useState(null);
    const [activeTab, setActiveTab] = useState("notes");

        const [darkMode, setDarkMode] = useState(false);

    function toggleTheme() {
        setDarkMode(prev => !prev);
    }

    
    function addNote(title, content) {
        const newNote = {
            id: Date.now(),
            title,
            content,
            color: "#ffffff",
            isPinned: false,
            isTrashed: false
        };

        setNotes(prev => [newNote, ...prev]);
    }

    
    function handleEdit(note) {
        setEditNote(note);
        setActiveTab("notes");
    }

    function updateNote(title, content) {
        setNotes(prev =>
            prev.map(note =>
                note.id === editNote.id
                    ? { ...note, title, content }
                    : note
            )
        );

        setEditNote(null);
    }

    
    function cancelEdit() {
        setEditNote(null);
    }


    function deleteNote(id) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, isTrashed: true, isPinned: false }
                    : note
            )
        );

        if (editNote && editNote.id === id) {
            setEditNote(null);
        }
    }

   
    function restoreNote(id) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, isTrashed: false }
                    : note
            )
        );
    }

   
    function permanentDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to permanently delete this note?"
        );

        if (confirmDelete) {
            setNotes(prev =>
                prev.filter(note => note.id !== id)
            );
        }
    }

    
    function togglePin(id) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, isPinned: !note.isPinned }
                    : note
            )
        );
    }

    
    function changeColor(id, color) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, color }
                    : note
            )
        );
    }

    
    const activeNotes = notes.filter(
        note => !note.isTrashed
    );

    const trashedNotes = notes.filter(
        note => note.isTrashed
    );

    
    const sortedNotes = [...activeNotes].sort(
        (a, b) => Number(b.isPinned) - Number(a.isPinned)
    );

    return (
        <div className={darkMode ? "app dark" : "app light"}>

            <aside className="sidebar">

                <h2>My Notes Collection</h2>

                <nav className="tabs">

                    <button
                        className={activeTab === "notes" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("notes")}
                    >
                        Notes: {activeNotes.length}
                    </button>

                    <button
                        className={activeTab === "trash" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("trash")}
                    >
                        Trash-Bin: {trashedNotes.length}
                    </button>

                </nav>

                <button
                    className="theme-btn"
                    onClick={toggleTheme}
                >
                    {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                </button>

            </aside>

            <main className="main-content">

                {activeTab === "notes" && (
                    <div className="notes-section">

                        <NoteForm
                            addNote={addNote}
                            editNote={editNote}
                            updateNote={updateNote}
                            cancelEdit={cancelEdit}
                        />

                        <NoteList
                            notes={sortedNotes}
                            handleEdit={handleEdit}
                            deleteNote={deleteNote}
                            togglePin={togglePin}
                            changeColor={changeColor}
                        />

                    </div>
                )}

                {activeTab === "trash" && (
                    <Trash
                        notes={trashedNotes}
                        restoreNote={restoreNote}
                        permanentDelete={permanentDelete}
                    />
                )}

            </main>

        </div>
    );
}

export default App;
