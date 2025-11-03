<script
  lang="ts"
  setup
>
import type { Todo } from '~/types';

defineProps<Omit<Todo, 'id'> & { disabled?: boolean }>();
defineEmits<{ change: [ boolean ] }>();
</script>

<template>
  <div
    :aria-label="title"
    class="flex items-center justify-between relative"
  >
    <UCheckbox
      :aria-checked="status"
      :label="title"
      :model-value="status"
      aria-label="done"
      class="flex-1"
      @change="$emit('change', !status)"
    />
    <div
      v-if="disabled"
      class="absolute inset-0"
    />
    <slot />
  </div>
</template>
