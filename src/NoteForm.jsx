
import { useEffect, useState } from "react";

function NoteForm({
    addNote,
    editNote,
    updateNote,
    cancelEdit
}) {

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
            alert("Please enter note content");
            return;
        }

        if (title.length > 100) {
            alert("Title must be under 100 characters");
            return;
        }

        if (editNote) {
            updateNote(title.trim(), content.trim());
        } else {
            addNote(title.trim(), content.trim());
        }

        setTitle("");
        setContent("");
    }

   
    function handleCancel() {
        setTitle("");
        setContent("");
        cancelEdit();
    }

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <h2 className="form-heading">
                Create a New Note
            </h2>

            <input
                type="text"
                placeholder="Title (Optional)"
                value={title}
                maxLength={100}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Write your note here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            />

            <div className="form-buttons">

                <button type="submit">
                    {editNote ? "Update Note" : "Add Note"}
                </button>

                {editNote && (
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                )}

            </div>

        </form>
    );
}

export default NoteForm;
