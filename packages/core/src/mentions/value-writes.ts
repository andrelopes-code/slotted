/**
 * Calls `onWrite` after a script sets the textarea's value or its form resets.
 * Neither fires `input`, so the write is seen at the property, over the one the
 * element already has: a framework may keep a property of its own there. Returns
 * what puts that property back.
 */
export function watchWrites(textarea: HTMLTextAreaElement, onWrite: () => void): () => void {
  const own = Object.getOwnPropertyDescriptor(textarea, 'value');
  const held = own ?? Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
  const document = textarea.ownerDocument;

  /* The event comes before the form writes its fields. */
  const onReset = (event: Event) => {
    if (event.target === textarea.form) setTimeout(onWrite);
  };
  document.addEventListener('reset', onReset);

  Object.defineProperty(textarea, 'value', {
    configurable: true,
    enumerable: true,
    get(): string {
      return held?.get?.call(textarea) as string;
    },
    set(next: string) {
      held?.set?.call(textarea, next);
      onWrite();
    },
  });

  return () => {
    document.removeEventListener('reset', onReset);
    if (own === undefined) Reflect.deleteProperty(textarea, 'value');
    else Object.defineProperty(textarea, 'value', own);
  };
}
