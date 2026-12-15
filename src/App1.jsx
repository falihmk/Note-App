
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {

    // Load notes from LocalStorage
    const [notes, setNotes] = useState(() => {
        try {
            const savedNotes = localStorage.getItem("my-notes");
            return savedNotes ? JSON.parse(savedNotes) : [];
        } catch {
            return [];
        }
    });

    const [activeTab, setActiveTab] = useState("notes");
    const [editNote, setEditNote] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [selectedNotes, setSelectedNotes] = useState([]);

    // Save notes to LocalStorage
    useEffect(() => {
        localStorage.setItem("my-notes", JSON.stringify(notes));
    }, [notes]);

    // Add and Update Note
    function saveNote(noteData) {

        // Duplicate validation
        const duplicate = notes.some(note =>
            note.id !== editNote?.id &&
            note.title.trim().toLowerCase() ===
            noteData.title.trim().toLowerCase() &&
            note.content.trim().toLowerCase() ===
            noteData.content.trim().toLowerCase()
        );

        if (duplicate) {
            alert("This note already exists!");
            return false;
        }

        if (editNote) {

            // Update Note
            setNotes(prev =>
                prev.map(note =>
                    note.id === editNote.id
                        ? {
                            ...note,
                            ...noteData,
                            updatedAt: new Date().toISOString()
                        }
                        : note
                )
            );

        } else {

            // Create Note
            const newNote = {
                id: Date.now(),
                ...noteData,
                isPinned: false,
                isArchived: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            setNotes(prev => [newNote, ...prev]);
        }

        setEditNote(null);
        setShowForm(false);

        return true;
    }

    // Open Edit Form
    function handleEdit(note) {
        setEditNote(note);
        setShowForm(true);
        setActiveTab("notes");
    }

    // Delete Note
    function deleteNote(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to permanently delete this note?"
        );

        if (confirmDelete) {
            setNotes(prev =>
                prev.filter(note => note.id !== id)
            );

            setSelectedNotes(prev =>
                prev.filter(item => item !== id)
            );
        }
    }

    // Pin / Unpin
    function togglePin(id) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, isPinned: !note.isPinned }
                    : note
            )
        );
    }

    // Archive / Unarchive
    function toggleArchive(id) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? { ...note, isArchived: !note.isArchived }
                    : note
            )
        );

        setSelectedNotes([]);
    }

    // Change Note Color
    function changeColor(id, color) {
        setNotes(prev =>
            prev.map(note =>
                note.id === id
                    ? {
                        ...note,
                        color,
                        updatedAt: new Date().toISOString()
                    }
                    : note
            )
        );
    }

    // Select / Unselect Notes
    function toggleSelect(id) {
        setSelectedNotes(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    }

    // Bulk Delete
    function bulkDelete() {

        if (selectedNotes.length === 0) return;

        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${selectedNotes.length} notes?`
        );

        if (confirmDelete) {
            setNotes(prev =>
                prev.filter(note => !selectedNotes.includes(note.id))
            );

            setSelectedNotes([]);
        }
    }

    // Active and Archived Notes
    const activeNotes = notes.filter(
        note => !note.isArchived
    );

    const archivedNotes = notes.filter(
        note => note.isArchived
    );

    const displayedNotes =
        activeTab === "archive"
            ? archivedNotes
            : activeNotes;

    return (
        <div className="min-h-screen bg-gray-100 md:flex">

            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                notesCount={activeNotes.length}
                archiveCount={archivedNotes.length}
            />

            <main className="flex-1 min-w-0 p-4 md:p-8">

                <div className="max-w-7xl mx-auto">

                    <div className="flex justify-between items-center gap-3 mb-6">

                        <h1 className="text-2xl font-bold text-gray-800">
                            {activeTab === "notes"
                                ? "My Notes"
                                : "Archived Notes"}
                        </h1>

                        {activeTab === "notes" && (
                            <button
                                onClick={() => {
                                    setEditNote(null);
                                    setShowForm(true);
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                            >
                                + New Note
                            </button>
                        )}

                    </div>

                    {showForm && activeTab === "notes" && (
                        <NoteForm
                            editNote={editNote}
                            notes={notes}
                            saveNote={saveNote}
                            onCancel={() => {
                                setShowForm(false);
                                setEditNote(null);
                            }}
                        />
                    )}

                    {selectedNotes.length > 0 && (
                        <div className="flex items-center gap-3 mb-4">

                            <p className="font-medium">
                                {selectedNotes.length} selected
                            </p>

                            <button
                                onClick={bulkDelete}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg"
                            >
                                Delete Selected
                            </button>

                        </div>
                    )}

                    <NoteList
                        notes={displayedNotes}
                        handleEdit={handleEdit}
                        deleteNote={deleteNote}
                        togglePin={togglePin}
                        toggleArchive={toggleArchive}
                        changeColor={changeColor}
                        selectedNotes={selectedNotes}
                        toggleSelect={toggleSelect}
                    />

                </div>

            </main>

        </div>
    );
}

export default App;
