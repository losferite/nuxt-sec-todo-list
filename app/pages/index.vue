<script
  lang="ts"
  setup
>
const { getList, deleteNote, createNote } = useNoteRepository();
const { openConfirm } = useConfirmAction();
const { openCreateAction } = useCreateAction();
const refresh = ref(0);

const { data } = useAsyncData('noteList', getList, { watch: [ refresh ] });

async function addNoteAction() {
  const result = await openCreateAction('Add note');

  if (result?.text) {
    await createNote({ title: result?.text });
    refresh.value += 1;
  }
}

async function deleteAction(noteId: string) {
  const isConfirmed = await openConfirm('Are you sure you want to delete this note?');

  if (isConfirmed) {
    await deleteNote(noteId);
    refresh.value += 1;
  }
}

useSeoMeta({
  title: 'List of notes'
});
</script>

<template>
  <main
    class="min-h-[calc(100vh-var(--ui-header-height))] lg:max-w-1/3 flex flex-col mx-auto p-3 gap-2"
  >
    <div
      class="sticky top-0 inset-x-0 text-lg font-bold flex justify-between"
      aria-label="Tracking events"
    >
      Tracking events:
      <UButton
        color="neutral"
        label="Add note"
        variant="outline"
        aria-label="Add note"
        @click="addNoteAction()"
      />
    </div>
    <div class="flex-1 overflow-auto divide-accented divide-y">
      <NoteItem
        v-for="note in data"
        :key="note.id"
        :title="note.title"
        :to="`/${note.id}`"
        @delete-action="deleteAction(note.id)"
      >
        <TodoItem
          v-for="todo in note.content"
          :key="todo.id"
          :title="todo.title"
          :status="todo.status"
          :disabled="true"
        />
      </NoteItem>
      <div
        v-for="note in data"
        :key="note.id"
        class="py-3 hidden"
      >
        <h3 class="text-lg font-bold text-ellipsis">#{{ note.id }} {{ note.title }}</h3>
        <ul
          class="pl-6 list-disc"
        >
          <li
            v-for="todo in note?.content?.slice(0, 3)"
            :key="todo.id"
            class="text-xs"
          >
            {{ todo.title }}
          </li>
        </ul>
        <div
          class="flex justify-end gap-3"
        >
          <UButton
            :to="`/${note.id}`"
            color="neutral"
            label="Edit"
            variant="outline"
          />
          <UButton
            color="warning"
            label="Delete"
            variant="outline"
            @click="deleteAction(note.id)"
          />
        </div>
      </div>
    </div>
  </main>
</template>
