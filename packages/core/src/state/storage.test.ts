import { afterEach, describe, expect, it, vi } from 'vitest';

import { storedText } from './storage';

afterEach(() => vi.unstubAllGlobals());

function memory(initial: Record<string, string> = {}) {
  const entries = new Map(Object.entries(initial));

  return {
    entries,
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => void entries.set(key, value),
    removeItem: (key: string) => void entries.delete(key),
  };
}

describe('storedText', () => {
  it('reads, writes and removes one entry, and takes it out for an empty text', () => {
    const storage = memory({ other: 'kept' });
    const entry = storedText(storage, 'view', 1);
    expect(entry.read()).toBeNull();

    entry.write('a=1');
    expect(entry.read()).toBe('a=1');

    entry.write('');
    expect(entry.read()).toBeNull();

    entry.write('a=1');
    entry.remove();
    expect([...storage.entries]).toEqual([['other', 'kept']]);
  });

  it.each([
    ['a line of parameters', 'size=25&v=2'],
    ['an object', '{"v":2,"items":[]}'],
  ])('leaves %s that a later version wrote as it is', (_, text) => {
    const storage = memory({ view: text });
    const entry = storedText(storage, 'view', 1);

    entry.write('size=10&v=1');
    entry.write('');
    expect(entry.read()).toBe(text);

    entry.remove();
    expect(entry.read()).toBeNull();
  });

  it('writes over text it cannot read a version from', () => {
    const storage = memory({ view: '{"v":' });
    storedText(storage, 'view', 1).write('size=10&v=1');

    expect(storage.entries.get('view')).toBe('size=10&v=1');
  });

  it('holds nothing when the store refuses, or when the page has none', () => {
    const refuse = () => {
      throw new Error('denied');
    };
    const refusing = { getItem: refuse, setItem: refuse, removeItem: refuse };

    for (const entry of [storedText(refusing, 'view', 1), storedText(null, 'view', 1)]) {
      expect(entry.read()).toBeNull();
      expect(() => entry.write('a=1')).not.toThrow();
      expect(() => entry.remove()).not.toThrow();
    }

    vi.stubGlobal('window', {
      get localStorage(): Storage {
        throw new Error('blocked');
      },
    });
    expect(storedText(undefined, 'view', 1).read()).toBeNull();
  });

  it('says when another tab changed the entry, and nothing else', () => {
    const page = Object.assign(new EventTarget(), { localStorage: memory() });
    vi.stubGlobal('window', page);
    const heard = vi.fn();
    const send = (key: string | null, storageArea: unknown = page.localStorage) =>
      page.dispatchEvent(Object.assign(new Event('storage'), { key, storageArea }));

    const stop = storedText(undefined, 'view', 1).watch(heard);
    send('other');
    send('view', memory());
    expect(heard).not.toHaveBeenCalled();

    send('view');
    send(null);
    expect(heard).toHaveBeenCalledTimes(2);

    stop();
    send('view');
    expect(heard).toHaveBeenCalledTimes(2);
  });
});
