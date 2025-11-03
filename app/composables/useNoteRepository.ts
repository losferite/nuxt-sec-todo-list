import type { Note, Todo } from '~/types';
import { uuid } from '~/utils/uuid';

export function useNoteRepository() {
  const { findNote, putStore, getList, deleteFromStore } = useStoreRepository();

  async function deleteNote(noteId: string): Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve, reject) => {
      if (!note) {
        return reject(new Error('Note not found'));
      }

      deleteFromStore(noteId);
      resolve();
    });
  }

  function createNote(note: Omit<Note<unknown>, 'id' | 'content'>): Promise<void> {
    return new Promise((resolve) => {
      putStore({ ...note, id: uuid(), content: [] });
      resolve();
    });
  }

  async function updateNoteContent(noteId: string, content: Todo[]): Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve, reject) => {
      if (!note) {
        return reject(new Error('Note not found'));
      }

      const newNote = { ...note, content };

      putStore(newNote);
      resolve();
    });
  }

  async function updateNote(noteId: string, data: Omit<Note<Todo>, 'id' | 'content'>): Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve, reject) => {
      if (!note) {
        return reject(new Error('Note not found'));
      }

      const newNote = Object.assign({}, note, data);
      putStore(newNote);
      resolve();
    });
  }


  return {
    getList,
    findNote,
    createNote,
    updateNote,
    updateNoteContent,
    deleteNote,
  };
}
