
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const colors = [
    "#ffffff",
    "#fff3b0",
    "#d8f3dc",
    "#dbeafe",
    "#fce7f3",
    "#ede9fe",
    "#ffddd2"
];

function NoteCard({
    note,
    handleEdit,
    deleteNote,
    togglePin,
    toggleArchive,
    changeColor,
    selected,
    toggleSelect
}) {

    return (
        <div
            style={{ backgroundColor: note.color }}
            className="rounded-xl p-4 shadow border border-gray-200 break-words"
        >

            {/* Title and Checkbox */}
            <div className="flex items-start gap-2 mb-3">

                <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleSelect(note.id)}
                    className="mt-1"
                />

                <h3 className="font-bold text-lg flex-1">
                    {note.title || "Untitled Note"}
                </h3>

                {note.isPinned && <span>📌</span>}

            </div>

            {/* Content with Markdown formatting */}
            <div className="text-gray-800 mb-4 break-words">

                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        p: ({ children }) => (
                            <p className="mb-2 whitespace-pre-wrap">
                                {children}
                            </p>
                        ),
                        ul: ({ children }) => (
                            <ul className="list-disc pl-5 mb-2">
                                {children}
                            </ul>
                        ),
                        ol: ({ children }) => (
                            <ol className="list-decimal pl-5 mb-2">
                                {children}
                            </ol>
                        ),
                        li: ({ children }) => (
                            <li>{children}</li>
                        ),
                        strong: ({ children }) => (
                            <strong className="font-bold">
                                {children}
                            </strong>
                        ),
                        em: ({ children }) => (
                            <em className="italic">
                                {children}
                            </em>
                        )
                    }}
                >
                    {note.content}
                </ReactMarkdown>

            </div>

            {/* Tags */}
            {(note.tags || []).length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">

                    {note.tags.map(tag => (
                        <span
                            key={tag}
                            className="bg-white/70 text-gray-700 text-xs px-2 py-1 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}

                </div>
            )}

            {/* Timestamps */}
            <div className="text-xs text-gray-600 mb-4">

                <p>
                    Created: {new Date(note.createdAt).toLocaleString()}
                </p>

                <p>
                    Updated: {new Date(note.updatedAt).toLocaleString()}
                </p>

            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mb-4">

                <button
                    onClick={() => handleEdit(note)}
                    className="card-btn"
                >
                    Edit
                </button>

                <button
                    onClick={() => togglePin(note.id)}
                    className="card-btn"
                >
                    {note.isPinned ? "Unpin" : "Pin"}
                </button>

                <button
                    onClick={() => toggleArchive(note.id)}
                    className="card-btn"
                >
                    {note.isArchived ? "Unarchive" : "Archive"}
                </button>

                <button
                    onClick={() => deleteNote(note.id)}
                    className="card-btn bg-red-600 hover:bg-red-700"
                >
                    Delete
                </button>

            </div>

            {/* Color picker */}
            <div className="flex flex-wrap gap-2">

                {colors.map(color => (
                    <button
                        key={color}
                        onClick={() => changeColor(note.id, color)}
                        style={{ backgroundColor: color }}
                        className={`w-6 h-6 rounded-full border ${note.color === color
                                ? "ring-2 ring-blue-500"
                                : "border-gray-300"
                            }`}
                        aria-label={`Change note color to ${color}`}
                    />
                ))}

            </div>

        </div>
    );
}

export default NoteCard;
