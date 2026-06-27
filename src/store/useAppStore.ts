import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { SolutionResponse } from '@/ai/types';

export interface SavedSession {
  id: string;
  timestamp: number;
  questionText: string;
  solution: SolutionResponse;
}

interface AppState {
  savedSessions: SavedSession[];
  recentUploads: string[]; // Base64 or local object URLs
  bookmarks: string[]; // IDs of bookmarked sessions
  
  // Actions
  saveSession: (session: SavedSession) => void;
  removeSession: (id: string) => void;
  addBookmark: (id: string) => void;
  removeBookmark: (id: string) => void;
  addRecentUpload: (upload: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      savedSessions: [],
      recentUploads: [],
      bookmarks: [],

      saveSession: (session) =>
        set((state) => ({ savedSessions: [session, ...state.savedSessions] })),
      removeSession: (id) =>
        set((state) => ({
          savedSessions: state.savedSessions.filter((s) => s.id !== id),
        })),
      addBookmark: (id) =>
        set((state) => ({ bookmarks: [...new Set([...state.bookmarks, id])] })),
      removeBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((bId) => bId !== id),
        })),
      addRecentUpload: (upload) =>
        set((state) => ({
          recentUploads: [upload, ...state.recentUploads].slice(0, 10), // keep last 10
        })),
    }),
    {
      name: 'questionai-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
