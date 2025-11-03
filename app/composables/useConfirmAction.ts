import ConfirmAction from '~/components/modals/ConfirmAction.vue';

export function useConfirmAction() {
  const overlay = useOverlay();
  const modal = overlay.create(ConfirmAction);

  async function openConfirm(title: string): Promise<boolean> {
    const instance = modal.open({
      title,
    });

    return await instance.result;
  }

  return {
    openConfirm,
  };
}
