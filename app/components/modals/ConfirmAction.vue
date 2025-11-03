<script
  lang="ts"
  setup
>
defineProps<{
  title: string
}>();

const emit = defineEmits<{ close: [ boolean ] }>();
</script>

<template>
  <UModal
    :close="{ onClick: () => emit('close', false) }"
    :title="title"
  >
    <template #footer>
      <div class="flex flex-1 justify-end gap-2">
        <UButton
          color="neutral"
          label="Dismiss"
          @click="emit('close', false)"
        />
        <UButton
          label="Save"
          @click="emit('close', true)"
        />
      </div>
    </template>
  </UModal>
</template>
