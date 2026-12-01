import { useEffect, useState } from 'react';

/** A box at the end of `<body>`, made on mount, for a layer that must not open in its caller. */
export function useDock(className: string): HTMLElement | null {
  const [dock, setDock] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.createElement('div');
    element.className = className;
    document.body.append(element);
    setDock(element);

    return () => {
      element.remove();
    };
  }, [className]);

  return dock;
}
