import CreateAction from '~/components/modals/CreateAction.vue';

export function useCreateAction() {
  const overlay = useOverlay();
  const modal = overlay.create(CreateAction);

  async function openCreateAction(title: string, text = ''): Promise<boolean | unknown> {
    const instance = modal.open({
      title,
      text,
    });
    const result = await instance.result;
    return result[0] ? result[1] : false;
  }

  return {
    openCreateAction,
  };
}
