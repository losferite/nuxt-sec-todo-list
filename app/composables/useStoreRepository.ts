import type { Note, NoteStore, Todo } from '~/types';

export function useStoreRepository() {
  const getFromLS = () => JSON.parse(localStorage.getItem('localStorageData') || '{}');
  const setToLS = (data: NoteStore) => localStorage.setItem('localStorageData', JSON.stringify(data));

  const store = useState<NoteStore>('noteStore', getFromLS);

  function findNote(noteId: string): Promise<Note<Todo>> {
    return new Promise((resolve, reject) => {
      if (!store.value?.[noteId]) {
        return reject(new Error('Note not found'));
      }
      return resolve(store.value[noteId]);
    });
  }

  function getList(): Promise<Note<Todo>[]> {
    return new Promise<Note<Todo>[]>((resolve) => resolve(Object.values(store.value || {})));
  }

  function putStore(data: Note<Todo>) {
    store.value[data.id] = data;

    setToLS(store.value);
  }

  function deleteFromStore(noteId: string) {
    store.value = Object.keys(store.value).reduce(
      (res, i) => (i !== noteId ? { ...res, [i]: store.value[i] } : res),
      {},
    );
    setToLS(store.value);
  }

  return {
    findNote,
    getList,
    putStore,
    deleteFromStore,
  };
}
