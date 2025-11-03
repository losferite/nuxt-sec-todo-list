<script
  lang="ts"
  setup
>
import type { RouteLocation } from '#vue-router';
import type { Note } from '~/types';

defineProps<Omit<Note<unknown>, 'content'> & { to: RouteLocation }>();
defineEmits<{ deleteAction: [] }>();
</script>

<template>
  <div
    class="py-3 flex flex-col gap-3"
  >
    <h3 class="text-lg font-bold text-ellipsis">{{ title }}</h3>
    <slot />
    <div
      class="flex justify-end gap-x-2"
    >
      <UButton
        v-if="to"
        :to="to"
        color="neutral"
        label="Edit"
        variant="outline"
      />
      <UButton
        color="warning"
        label="Delete"
        variant="outline"
        @click="$emit('deleteAction')"
      />
    </div>
  </div>
</template>
