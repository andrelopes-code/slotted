type TextStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** One entry of a store, reached so that a store that refuses holds nothing. */
export interface StoredText {
  /** What the store holds under the key; `null` when it holds nothing or refuses. */
  read(): string | null;
  /**
   * Writes the text; an empty one takes the entry out. An entry written by a
   * later version of the format stays as it is, so a page still running the
   * older code does not take from it what it cannot read.
   */
  write(text: string): void;
  /** Takes the entry out, whatever version wrote it. */
  remove(): void;
  /** Calls back each time another tab changed the entry. Returns the unsubscribe. */
  watch(onChange: () => void): () => void;
}

/**
 * The entry a view, a layout or a list of views is kept under. `storage` left
 * out is the page's `localStorage`; `null` keeps nothing. A private window, a
 * full quota, a blocked origin and a server read as nothing stored.
 */
export function storedText(
  storage: TextStorage | null | undefined,
  key: string,
  version: number,
): StoredText {
  const store = storage === undefined ? pageStorage() : storage;

  const read = () => {
    try {
      return store?.getItem(key) ?? null;
    } catch {
      return null;
    }
  };

  const remove = () => {
    try {
      store?.removeItem(key);
    } catch {
      /* The store refused; nothing was kept in it either way. */
    }
  };

  return {
    read,
    remove,

    write(text) {
      if (versionOf(read() ?? '') > version) return;
      if (text === '') {
        remove();
        return;
      }

      try {
        store?.setItem(key, text);
      } catch {
        /* The store refused; the value stays in memory. */
      }
    },

    watch(onChange) {
      if (store === null || typeof window === 'undefined') return () => undefined;

      const handleStorage = (event: StorageEvent) => {
        if (event.storageArea !== store) return;
        /* No key is the whole store cleared. */
        if (event.key === null || event.key === key) onChange();
      };
      window.addEventListener('storage', handleStorage);

      return () => window.removeEventListener('storage', handleStorage);
    },
  };
}

function pageStorage(): TextStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

/** The `v` of an object or of a line of parameters; not a number when there is none. */
function versionOf(text: string): number {
  if (!text.startsWith('{')) return Number(new URLSearchParams(text).get('v'));

  try {
    return Number((JSON.parse(text) as { v?: unknown }).v);
  } catch {
    return Number.NaN;
  }
}
