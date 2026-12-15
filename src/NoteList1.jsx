
import { useMemo, useState } from "react";
import NoteCard from "./NoteCard";

function NoteList({
    notes,
    handleEdit,
    deleteNote,
    togglePin,
    toggleArchive,
    changeColor,
    selectedNotes,
    toggleSelect
}) {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("newest");

    // Get all unique categories
    const categories = useMemo(() => {
        return [
            ...new Set(
                notes.flatMap(note => note.tags || [])
            )
        ];
    }, [notes]);

    // Search and Filter
    let filteredNotes = notes.filter(note => {

        const text =
            `${note.title} ${note.content} ${(note.tags || []).join(" ")}`
                .toLowerCase();

        const matchesSearch =
            text.includes(search.toLowerCase());

        const matchesCategory =
            category === "All" ||
            (note.tags || []).includes(category);

        return matchesSearch && matchesCategory;
    });

    // Sort
    filteredNotes.sort((a, b) => {

        if (a.isPinned !== b.isPinned) {
            return Number(b.isPinned) - Number(a.isPinned);
        }

        if (sort === "title") {
            return a.title.localeCompare(b.title);
        }

        if (sort === "color") {
            return a.color.localeCompare(b.color);
        }

        if (sort === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }

        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    // Select all visible notes
    const allVisibleSelected =
        filteredNotes.length > 0 &&
        filteredNotes.every(note =>
            selectedNotes.includes(note.id)
        );

    function toggleSelectAll() {
        if (allVisibleSelected) {
            filteredNotes.forEach(note => {
                if (selectedNotes.includes(note.id)) {
                    toggleSelect(note.id);
                }
            });
        } else {
            filteredNotes.forEach(note => {
                if (!selectedNotes.includes(note.id)) {
                    toggleSelect(note.id);
                }
            });
        }
    }

    if (notes.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                <p className="text-5xl mb-4">📝</p>
                <h2 className="text-xl font-semibold">
                    No notes available
                </h2>
                <p>Create your first note!</p>
            </div>
        );
    }

    return (
        <div>

            {/* Search */}
            <input
                type="search"
                placeholder="🔍 Search notes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full p-3 border rounded-lg mb-4 outline-blue-500"
            />

            {/* Filter and Sort */}
            <div className="flex flex-wrap gap-3 mb-5">

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="border rounded-lg p-3 bg-white"
                >
                    <option value="All">All Categories</option>

                    {categories.map(item => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                    className="border rounded-lg p-3 bg-white"
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">Sort by Title</option>
                    <option value="color">Sort by Color</option>
                </select>

                <button
                    onClick={toggleSelectAll}
                    className="border rounded-lg px-4 py-2 hover:bg-gray-100"
                >
                    {allVisibleSelected ? "Unselect All" : "Select All"}
                </button>

            </div>

            {/* Notes */}
            {filteredNotes.length === 0 ? (

                <p className="text-center text-gray-500 py-16">
                    No matching notes found.
                </p>

            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

                    {filteredNotes.map(note => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            handleEdit={handleEdit}
                            deleteNote={deleteNote}
                            togglePin={togglePin}
                            toggleArchive={toggleArchive}
                            changeColor={changeColor}
                            selected={selectedNotes.includes(note.id)}
                            toggleSelect={toggleSelect}
                        />
                    ))}

                </div>

            )}

        </div>
    );
}

export default NoteList;
