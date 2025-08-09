import { create } from "zustand";
import { api } from "../services/api";

export const useBookmarkStore = create((set, get) => ({
  bookmarks: [],
  tags: [],
  loading: false,
  error: null,
  filters: { search: "", tags: [], archived: false },

  fetchBookmarks: async () => {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.tags.length) params.tags = filters.tags.join(",");
      if (filters.archived) params.archived = true;
      const { data } = await api.get("/bookmarks", { params });
      set({ bookmarks: data, loading: false });
    } catch (e) {
      set({ error: e.message, loading: false });
    }
  },

  addBookmark: async (url, tags = []) => {
    try {
      const { data } = await api.post("/bookmarks", { url, tags });
      set((s) => ({ bookmarks: [data, ...s.bookmarks] }));
    } catch (e) {
      set({ error: e.message });
    }
  },

  deleteBookmark: async (id) => {
    try {
      await api.delete(`/bookmarks/${id}`);
      set((s) => ({ bookmarks: s.bookmarks.filter((b) => b._id !== id) }));
    } catch (e) {
      set({ error: e.message });
    }
  },

  updateBookmark: async (id, updates) => {
    try {
      const { data } = await api.put(`/bookmarks/${id}`, updates);
      set((s) => ({
        bookmarks: s.bookmarks.map((b) => (b._id === id ? data : b)),
      }));
    } catch (e) {
      set({ error: e.message });
    }
  },

  reorderBookmarks: async (orderArray) => {
    try {
      await api.put("/bookmarks/order", { bookmarks: orderArray });
      set((s) => ({
        bookmarks: s.bookmarks
          .map((b) => {
            const found = orderArray.find(o => o.id === b._id);
            return found ? { ...b, order: found.order } : b;
          })
          .sort((a, b) => a.order - b.order),
      }));
    } catch (e) {
      set({ error: e.message });
    }
  },

  setFilters: (filters) => set({ filters }),
}));
