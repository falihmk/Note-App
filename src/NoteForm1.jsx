
import { useEffect, useRef, useState } from "react";

const colors = [
    "#ffffff",
    "#fff3b0",
    "#d8f3dc",
    "#dbeafe",
    "#fce7f3",
    "#ede9fe",
    "#ffddd2"
];

function NoteForm({
    editNote,
    saveNote,
    onCancel
}) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [color, setColor] = useState("#ffffff");
    const [tags, setTags] = useState("");

    const contentRef = useRef(null);

    // Load existing note when editing
    useEffect(() => {

        if (editNote) {
            setTitle(editNote.title);
            setContent(editNote.content);
            setColor(editNote.color);
            setTags(editNote.tags.join(", "));
        } else {
            setTitle("");
            setContent("");
            setColor("#ffffff");
            setTags("");
        }

    }, [editNote]);

    // Insert Markdown formatting
    function insertFormat(before, after = "") {

        const textarea = contentRef.current;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;

        const selectedText = content.substring(start, end);

        const newContent =
            content.substring(0, start) +
            before +
            selectedText +
            after +
            content.substring(end);

        setContent(newContent);

        requestAnimationFrame(() => {
            textarea.focus();

            const cursorPosition = start + before.length;

            textarea.setSelectionRange(
                cursorPosition,
                cursorPosition + selectedText.length
            );
        });
    }

    // Submit Form
    function handleSubmit(e) {

        e.preventDefault();

        if (!content.trim()) {
            alert("Content is required!");
            return;
        }

        if (title.length > 100) {
            alert("Title must be maximum 100 characters!");
            return;
        }

        if (content.length > 5000) {
            alert("Content must be maximum 5000 characters!");
            return;
        }

        const tagList = tags
            .split(",")
            .map(tag => tag.trim())
            .filter(Boolean);

        if (
            tags.length > 200 ||
            tagList.some(tag => tag.length > 30)
        ) {
            alert("Each tag must be maximum 30 characters!");
            return;
        }

        const success = saveNote({
            title: title.trim(),
            content: content.trim(),
            color,
            tags: tagList
        });

        if (success) {
            setTitle("");
            setContent("");
            setTags("");
            setColor("#ffffff");
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl shadow p-5 mb-8 border"
        >

            <h2 className="text-xl font-bold mb-5">
                {editNote ? "Edit Note" : "Create a New Note"}
            </h2>

            {/* Title */}
            <input
                type="text"
                placeholder="Title (Optional)"
                value={title}
                maxLength={100}
                onChange={e => setTitle(e.target.value)}
                className="w-full border rounded-lg p-3 mb-3 outline-blue-500"
            />

            <p className="text-right text-xs text-gray-500 mb-3">
                {title.length}/100
            </p>

            {/* Formatting buttons */}
            <div className="flex gap-2 mb-3">

                <button
                    type="button"
                    onClick={() => insertFormat("**", "**")}
                    className="border rounded px-4 py-2 hover:bg-gray-100"
                >
                    <b>B</b>
                </button>

                <button
                    type="button"
                    onClick={() => insertFormat("*", "*")}
                    className="border rounded px-4 py-2 hover:bg-gray-100"
                >
                    <i>I</i>
                </button>

                <button
                    type="button"
                    onClick={() => insertFormat("\n- ")}
                    className="border rounded px-4 py-2 hover:bg-gray-100"
                >
                    • List
                </button>

            </div>

            {/* Content */}
            <textarea
                ref={contentRef}
                placeholder="Write your note here..."
                value={content}
                maxLength={5000}
                onChange={e => setContent(e.target.value)}
                onKeyDown={e => {
                    if (e.ctrlKey && e.key === "Enter") {
                        e.preventDefault();
                        e.currentTarget.form.requestSubmit();
                    }
                }}
                className="w-full h-36 border rounded-lg p-3 mb-2 outline-blue-500 resize-none"
            />

            <p className="text-right text-xs text-gray-500 mb-4">
                {content.length}/5000 characters
            </p>

            {/* Tags */}
            <input
                type="text"
                placeholder="Tags (comma separated)"
                value={tags}
                maxLength={200}
                onChange={e => setTags(e.target.value)}
                className="w-full border rounded-lg p-3 mb-5 outline-blue-500"
            />

            {/* Color picker */}
            <p className="font-semibold mb-3">
                Choose Note Color
            </p>

            <div className="flex gap-3 flex-wrap">

                {colors.map(item => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setColor(item)}
                        style={{ backgroundColor: item }}
                        className={`w-8 h-8 rounded-full border ${color === item
                                ? "ring-2 ring-blue-500"
                                : ""
                            }`}
                    />
                ))}

            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                    {editNote ? "Update Note" : "Add Note"}
                </button>

                <button
                    type="button"
                    onClick={onCancel}
                    className="bg-gray-200 px-5 py-2 rounded-lg hover:bg-gray-300"
                >
                    Cancel
                </button>

            </div>

            <p className="text-xs text-gray-500 mt-3">
                Ctrl + Enter to save
            </p>

        </form>
    );
}

export default NoteForm;
