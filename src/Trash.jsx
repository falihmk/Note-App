
function Trash({
    notes,
    restoreNote,
    permanentDelete
}) {

    return (

        <div className="trash-container">

            <h2>Trash</h2>

            {notes.length === 0 ? (

                <p className="empty-message">
                    Trash is empty
                </p>

            ) : (

                <div className="notes-list">

                    {notes.map((note) => (

                        <div
                            className="note-card"
                            key={note.id}
                            style={{ backgroundColor: note.color }}
                        >

                            <h3>
                                {note.title || "Untitled Note"}
                            </h3>

                            <p>{note.content}</p>

                            <div className="note-actions">

                                <button
                                    className="restore-btn"
                                    onClick={() => restoreNote(note.id)}
                                >
                                    Restore
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => {
                                        const confirmDelete =
                                            window.confirm(
                                                "Delete permanently?"
                                            );

                                        if (confirmDelete) {
                                            permanentDelete(note.id);
                                        }
                                    }}
                                >
                                    Delete Permanently
                                </button>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default Trash;
