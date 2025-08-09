import React from "react";
import { X } from "lucide-react";

/**
 * @param {object} bookmark - bookmark object
 * @param {function} onDelete - handler for deleting this bookmark
 * @param {function} onEdit - handler for editing this bookmark (optional)
 * @param {boolean} isDragging - passed from DnD to alter opacity
 * @param {function} onShowSummary - function to call to show summary (handled in parent/modal)
 */
export default function BookmarkCard({ bookmark, onDelete, onEdit, isDragging, onShowSummary }) {
  // Default to ['untagged'] if no tags
  const defaultTag = ["untagged"];
  const tagsToDisplay = bookmark.tags && bookmark.tags.length > 0 ? bookmark.tags : defaultTag;

  return (
    <div
      className={`relative bg-white dark:bg-gray-800 shadow rounded p-4 flex flex-col w-full transition hover:shadow-lg break-words`}
      style={{ opacity: isDragging ? 0.85 : 1, cursor: "pointer" }}
      tabIndex={0}
      onClick={() => onShowSummary && onShowSummary(bookmark)}
      title="Click for summary"
    >
      {/* Delete icon (does NOT trigger summary) */}
      <button
        type="button"
        onClick={e => {
          e.stopPropagation(); // Don't trigger card click/modal
          onDelete();
        }}
        className="absolute top-2 right-2 p-1 bg-gray-200 dark:bg-gray-700 rounded-full hover:bg-red-500 hover:text-white transition"
        aria-label="Delete Bookmark"
        tabIndex={0}
      >
        <X size={18} />
      </button>

      {/* Title, favicon */}
      <div className="flex mb-2 items-center gap-2 flex-wrap">
        {bookmark.favicon && (
          <img src={bookmark.favicon} className="h-5 w-5" alt="" />
        )}
        <span className="font-bold text-lg break-words">{bookmark.title}</span>
      </div>

      {/* URL */}
      <div className="mb-2 text-gray-500 dark:text-gray-300 text-sm break-all">
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
          className="hover:underline"
        >
          {bookmark.url}
        </a>
      </div>

      {/* Tags */}
      <div className="flex gap-1 flex-wrap text-blue-500 text-xs mb-2">
        {tagsToDisplay.map((tag, i) => (
          <span key={i} className="px-2 py-1 bg-blue-100 rounded mb-1">{tag}</span>
        ))}
      </div>

      {/* If you want, add edit button here */}
      {/* {onEdit && (
        <button
          onClick={e => {
            e.stopPropagation();
            onEdit(bookmark);
          }}
          className="mt-2 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded text-gray-700 dark:text-gray-100"
        >
          Edit
        </button>
      )} */}

      {/* Summary is handled at parent/modal level */}
      {/* You CAN display a small "(Click for summary)" note here for better UX */}
      <div className="mt-1 text-xs text-gray-400 opacity-70 select-none cursor-pointer text-center">
        Generate Summary
      </div>
    </div>
  );
}
