export function closeOnBackdrop(dialog: HTMLDialogElement) {
  const isBackdropEvent = (event: MouseEvent) => {
    if (event.target !== dialog) return false;

    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return (
      event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom
    );
  };

  let pressedBackdrop = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressedBackdrop = isBackdropEvent(event);
  });
  dialog.addEventListener("click", (event) => {
    if (pressedBackdrop && isBackdropEvent(event)) dialog.close();
    pressedBackdrop = false;
  });
}
