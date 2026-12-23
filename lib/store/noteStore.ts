import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { NewNote } from '@/types/note';

interface NoteStore {
  draft: NewNote;
  setDraft: (note: Partial<NewNote>) => void;
  clearDraft: () => void;
}

const initialDraft: NewNote = { title: '', content: '', tag: 'Todo' };

export const useNoteStore = create<NoteStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) =>
        set(({ draft }) => ({ draft: { ...draft, ...note } })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    { name: 'note-draft', partialize: ({ draft }) => ({ draft }) },
  ),
);
