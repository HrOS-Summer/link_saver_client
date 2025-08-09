import React, { useState, useMemo } from "react";
import { useBookmarkStore } from "../stores/useBookmarkStore";
import toast from "react-hot-toast";
import BookmarkGrid from "../components/bookmarks/BookmarkGrid";
import Navbar from "../components/Navbar";
import { fetchJinaSummary } from "../utils/jinaSummary";
import { fetchGeminiSummary } from "../utils/geminiSummary";
import { X } from "lucide-react";

export default function Home() {
  const { bookmarks, fetchBookmarks, addBookmark } = useBookmarkStore();
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");
  const [summaryPaneOpen, setSummaryPaneOpen] = useState(false);
  const [activeTag, setActiveTag] = useState("all");

  React.useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleAddBookmark = async (e) => {
    e.preventDefault();
    let newTags = tags.split(",").map(t => t.trim()).filter(Boolean);
    if (newTags.length === 0) newTags = ["untagged"];
    await addBookmark(url, newTags);
    setUrl(""); setTags("");
    toast.success("Bookmark added!");
    fetchBookmarks();
  };

  const handleGenerateSummary = async (bookmark) => {
    setSummaryPaneOpen(true);
    setSummaryLoading(true);
    setSummaryError("");
    setSummary("");
    try {
      const jinaText = await fetchJinaSummary(bookmark.url);
      const geminiText = await fetchGeminiSummary(jinaText);
      setSummary(geminiText);
    } catch (e) {
      setSummaryError(e.message || "Could not fetch or summarize.");
    } finally {
      setSummaryLoading(false);
    }
  };

  const closeSummaryPane = () => {
    setSummaryPaneOpen(false);
    setSummary("");
    setSummaryError("");
  };

  // Filter bookmarks according to active tag
  const filteredBookmarks = useMemo(() => {
    if (activeTag === "all") return bookmarks;
    return bookmarks.filter(bookmark =>
      bookmark.tags && bookmark.tags.includes(activeTag)
    );
  }, [bookmarks, activeTag]);

  // List all unique tags including "all"
  const allUniqueTags = useMemo(() => {
    const uniqueTags = new Set();
    bookmarks.forEach(bookmark => {
      if (bookmark.tags) {
        bookmark.tags.forEach(tag => uniqueTags.add(tag));
      }
    });
    return ["all", ...Array.from(uniqueTags)];
  }, [bookmarks]);

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Navbar />
      {/* Responsive layout: flex-col on mobile, row on desktop */}
      <div className="flex flex-col md:flex-row max-w-6xl mx-auto pt-6 gap-6 px-2 md:px-6">
        
        {/* FILTERS: horizontal scroll on mobile */}
        <div className="w-full md:w-1/4 mb-4 md:mb-0">
          <div className="font-semibold mb-2">Filter by Tag:</div>
          <div className="flex flex-wrap md:flex-col gap-2 overflow-x-auto">
            {allUniqueTags.map((tag) => (
              <button
                key={tag}
                className={`px-4 py-2 rounded transition whitespace-nowrap
                  ${activeTag === tag ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1">
          <form
            onSubmit={handleAddBookmark}
            className="flex flex-col md:flex-row items-center md:space-x-3 space-y-3 md:space-y-0 mb-6"
          >
            <input
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="Paste URL here..."
              className="flex-1 py-2 px-3 border border-gray-300 rounded shadow-sm mb-2 md:mb-0 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white dark:border-gray-700"
              required
            />
            <input
              value={tags}
              onChange={e => setTags(e.target.value)}
              placeholder="Tags (comma separated)"
              className="flex-1 py-2 px-3 border border-gray-300 rounded shadow-sm mb-2 md:mb-0 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:text-white dark:border-gray-700"
            />
            <button
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition"
            >
              Add Bookmark
            </button>
          </form>
          <BookmarkGrid
            bookmarks={filteredBookmarks}
            viewMode="grid"
            onShowSummary={handleGenerateSummary}
          />
          {/* Summary pane/modal */}
          {summaryPaneOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
              <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md w-full max-w-lg relative">
                <button
                  className="absolute top-2 right-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-red-500 hover:text-white"
                  onClick={closeSummaryPane}
                  aria-label="Close summary"
                >
                  <X size={18} />
                </button>
                <h2 className="text-lg font-bold mb-2">AI-generated summary</h2>
                {summaryLoading && <div className="text-sm text-gray-400">Generating summary...</div>}
                {summaryError && <div className="text-sm text-red-500">{summaryError}</div>}
                {summary && !summaryLoading && (
                  <div className="text-gray-800 dark:text-gray-100 whitespace-pre-line break-words">{summary}</div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
