<script
  lang="ts"
  setup
>
interface FormResult {
  text: string;
}

const props = defineProps<{
  title: string;
  text?: string;
}>();
const form = useTemplateRef('form');
const state = reactive<FormResult>({ text: props.text || '' });

async function onSubmit() {
  return new Promise<void>((resolve, reject) => {
    if (form.value?.getErrors()?.length) {
      reject();
    } else {
      emit('close', [ true, state ]);
      resolve();
    }
  });
}

async function validate(data: Partial<typeof state>) {
  if (!data.text?.length) {
    return [ { name: 'text', message: 'Required' } ];
  }
  if (data.text?.length > 255) {
    return [ { name: 'text', message: 'Too long' } ];
  }
  return [];
}

const emit = defineEmits<{ close: [ [ boolean, FormResult | undefined ] ] }>();
</script>

<template>
  <UModal
    :close="{ onClick: () => emit('close', [false, undefined]) }"
    :title="title"
  >
    <template #body>
      <UForm
        ref="form"
        :state="state"
        :validate="validate"
        @submit="onSubmit"
      >
        <UFormField
          name="text"
        >
          <UInput
            v-model="state.text"
            class="w-full"
          />
        </UFormField>
      </UForm>
    </template>
    <template #footer>
      <div class="flex flex-1 justify-end gap-2">
        <UButton
          color="neutral"
          label="Dismiss"
          @click="emit('close', [false, undefined])"
        />
        <UButton
          label="Save"
          @click="form?.submit()"
        />
      </div>
    </template>
  </UModal>
</template>
