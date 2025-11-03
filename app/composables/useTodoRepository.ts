import type { Todo } from '~/types';

export function useTodoRepository() {
  const { findNote, putStore } = useStoreRepository();

  async function createTodo(noteId: string, todo: Omit<Todo, 'id' | 'status'>): Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve, reject) => {
      const data: Todo = { ...todo, id: uuid(), status: false };
      note.content = [ ...note.content, data];

      putStore(note);
      resolve();
    })
  }

  async function updateTodo(noteId:string, todoId:string, todo: Omit<Todo, 'id'>): Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve) => {
      const newNoteContent = note.content.reduce((acc, item): Todo[] => {
        return item.id === todoId ? [...acc, { ...todo, id: todoId }] : [...acc, item];
      }, []);

      putStore({ ...note, content: newNoteContent });
      resolve();
    })
  }

  async function deleteTodo(noteId:string, todoId:string,):Promise<void> {
    const note = await findNote(noteId);

    return new Promise((resolve) => {
      const newNoteContent = note.content.reduce((acc, item): Todo[] => {
        return item.id === todoId ? acc : [...acc, item];
      }, []);

      putStore({ ...note, content: newNoteContent });
      resolve();
    })
  }

  return {
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
