
import { useEffect, useState } from "react";

function NoteForm({ addNote, editNote, updateNote }) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (editNote) {
            setTitle(editNote.title);
            setContent(editNote.content);
        } else {
            setTitle("");
            setContent("");
        }
    }, [editNote]);

    function handleSubmit(e) {
        e.preventDefault();

        if (content.trim() === "") {
            alert("Content is required");
            return;
        }

        if (title.length > 100) {
            alert("Title must be under 100 characters");
            return;
        }

        if (editNote) {
            updateNote(title, content);
        } else {
            addNote(title, content);
        }

        setTitle("");
        setContent("");
    }

    return (
        <form className="note-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Title (Optional)"
                value={title}
                maxLength={100}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Write your note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            />

            <button type="submit">
                {editNote ? "Update Note" : "Add Note"}
            </button>

        </form>
    );
}

export default NoteForm;