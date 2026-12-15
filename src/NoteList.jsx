
import NoteCard from "./NoteCard";

function NoteList({
    notes,
    handleEdit,
    deleteNote,
    togglePin,
    changeColor
}) {

    const pinnedNotes = notes.filter(
        (note) => note.isPinned
    );

    const otherNotes = notes.filter(
        (note) => !note.isPinned
    );

    function renderNotes(noteArray) {
        return noteArray.map((note) => (
            <NoteCard
                key={note.id}
                note={note}
                handleEdit={handleEdit}
                deleteNote={deleteNote}
                togglePin={togglePin}
                changeColor={changeColor}
            />
        ));
    }

    return (
        <div className="notes-container">

            {notes.length === 0 ? (

                <p className="empty-message">
                    No notes available. Create your first note!
                </p>

            ) : (

                <>
                    {pinnedNotes.length > 0 && (
                        <>
                            <h2>Pinned Notes</h2>

                            <div className="notes-grid">
                                {renderNotes(pinnedNotes)}
                            </div>
                        </>
                    )}

                    {otherNotes.length > 0 && (
                        <>
                            <h2>Other Notes</h2>

                            <div className="notes-grid">
                                {renderNotes(otherNotes)}
                            </div>
                        </>
                    )}
                </>

            )}

        </div>
    );
}

export default NoteList;
