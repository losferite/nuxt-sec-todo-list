<script
  lang="ts"
  setup
>
import type { Todo } from '~/types';

const { params } = useRoute();
const { findNote, updateNote } = useNoteRepository();
const { createTodo, updateTodo, deleteTodo } = useTodoRepository();
const refresh = ref(0);
const { openCreateAction } = useCreateAction();
const noteId = computed(() => params.noteId as string);

const { data, status, error } = useAsyncData(() => findNote(noteId.value), { watch: [ refresh ] });

useSeoMeta({
  title: `Note details. ${ data.value?.title }`
})

async function addTodoAction() {
  const result = await openCreateAction('Add note');

  if (result?.text) {
    await createTodo(noteId.value, { title: result?.text });
    refresh.value += 1;
  }
}
async function editNoteAction() {
  const result = await openCreateAction('Edit note', data.value?.title);

  if (result?.text) {
    await updateNote(noteId.value, { title: result?.text });
    refresh.value += 1;
  }
}

async function editTodoAction(todo: Todo) {
  const result = await openCreateAction('Edit note', data.value?.content.find((item) => item.id === todo.id)?.title);

  if (result?.text) {
    const {id, ...newTodo} = todo;
    await updateTodo(noteId.value, id, { ...newTodo, title: result?.text });
    refresh.value += 1;
  }
}

async function doneTodoAction(todo: Todo, status: boolean) {
  console.log({ todo, status });
  const {id, ...rest} = todo;
  await updateTodo(noteId.value, id, { ...rest, status });
  refresh.value += 1;
}

async function deleteTodoAction(todoId: string) {
  await deleteTodo(noteId.value, todoId);
  refresh.value += 1;

}

</script>

<template>
  <div
    class="lg:max-w-1/3 mx-auto p-3"
  >
    <UEmpty
      v-if="status === 'error'"
      :title="error?.message"
    />

    <div
      v-if="status === 'success'"
    >
      <div
        class="flex items-center justify-between"
      >
        <h1 class="text-lg font-bold flex-1">{{ data?.title }}</h1>

        <UButton
          color="neutral"
          label="Edit"
          type="button"
          variant="outline"
          @click="editNoteAction()"
        />
        <UButton
          color="neutral"
          label="Add todo"
          type="button"
          variant="outline"
          @click="addTodoAction()"
        />
      </div>
      <div
        class="pl-6 list-disc divide-accented divide-y"
      >
        <TodoItem
          v-for="todo in data?.content"
          :key="todo.id"
          :status="todo.status"
          :title="todo.title"
          class="py-5"
          @change="doneTodoAction(todo, $event)"
        >
          <UButton
            type="button"
            label="Edit"
            variant="ghost"
            @click="editTodoAction(todo)"
          />
          <UButton
            type="button"
            label="Delete"
            variant="ghost"
            @click="deleteTodoAction(todo.id)"
          />
        </TodoItem>
      </div>
    </div>
  </div>
</template>
