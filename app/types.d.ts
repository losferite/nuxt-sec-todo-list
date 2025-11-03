export interface Note<T> {
  id: string;
  title: string;
  content: T[];
}

export interface Todo {
  id: string;
  title: string;
  status: boolean;
}

export type NoteStore = Record<string, Note<Todo>>;
