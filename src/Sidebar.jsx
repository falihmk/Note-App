
function Sidebar({
    activeTab,
    setActiveTab,
    notesCount,
    archiveCount
}) {

    return (
        <aside className="w-full md:w-64 bg-white border-r p-5 flex flex-col">

            <h2 className="text-2xl font-bold mb-8 text-gray-800">
                📝 My Notes
            </h2>

            <nav className="space-y-3">

                <button
                    onClick={() => setActiveTab("notes")}
                    className={`w-full text-left p-3 rounded-lg ${activeTab === "notes"
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                >
                    📝 Notes ({notesCount})
                </button>

                <button
                    onClick={() => setActiveTab("archive")}
                    className={`w-full text-left p-3 rounded-lg ${activeTab === "archive"
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                >
                    📦 Archive ({archiveCount})
                </button>

            </nav>

        </aside>
    );
}

export default Sidebar;
