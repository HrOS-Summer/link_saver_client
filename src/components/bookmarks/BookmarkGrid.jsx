import React from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import BookmarkCard from "./BookmarkCard";
import { useBookmarkStore } from "../../stores/useBookmarkStore";
import toast from "react-hot-toast";

export default function BookmarkGrid({ viewMode = "grid", onShowSummary, bookmarks }) {
  const { reorderBookmarks, deleteBookmark, updateBookmark, loading } = useBookmarkStore();

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    const reordered = Array.from(bookmarks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    const updates = reordered.map((b, idx) => ({ id: b._id, order: idx }));
    await reorderBookmarks(updates);
    toast.success("Bookmarks reordered!");
  };

  if (loading) return <div className="text-center">Loading bookmarks...</div>;
  if (!bookmarks || bookmarks.length === 0)
    return <div className="text-center text-gray-500 py-20">No bookmarks yet.</div>;

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable
        droppableId="bookmarks"
        direction={viewMode === "grid" ? "horizontal" : "vertical"}
      >
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            // grid is responsive: 1 column on xs, 2 on md, 3 on xl
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {bookmarks.map((bookmark, index) => (
              <Draggable
                key={bookmark._id}
                draggableId={bookmark._id}
                index={index}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    style={{
                      ...provided.draggableProps.style,
                      opacity: snapshot.isDragging ? 0.85 : 1,
                    }}
                  >
                    <BookmarkCard
                      bookmark={bookmark}
                      onEdit={updateBookmark}
                      onDelete={() => deleteBookmark(bookmark._id)}
                      isDragging={snapshot.isDragging}
                      onShowSummary={onShowSummary}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
