import { withSelectorKey } from '@slotted/core/selector-key';
import '@slotted/styles/toast/toast.css';

import { SHEET_QUERY } from '@slotted/core/extent';
import { createRemovalFocus } from '@slotted/core/focus';
import { type FamilyTranslator, toastMessages, type ToastMessages } from '@slotted/core/i18n';
import { createPortalRoot } from '@slotted/core/portal';
import type { ToastMessage } from '@slotted/core/toast';
import { createToastStore, observeToastPile, pileIndices } from '@slotted/core/toast';
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';

import { useMessages } from '../i18n';
import { useMediaQuery } from '../picker-panel/use-media-query';
import { useToastDefaults, useToaster } from './toast-defaults';
import { Toast } from './toast-parts';
import type { ToastContent, ToastDefaults, ToastRegionProps, ToastStore } from './toast.types';
import { useToastKeyboardInset } from './use-toast-keyboard-inset';
import { useToastReach } from './use-toast-reach';

export interface ToastRegionContextValue {
  store: ToastStore<ToastContent>;
  defaults: ToastDefaults;
  swipe: boolean;
  swipeThreshold: number;
  placement: ToastRegionProps['placement'];
  /** Where the keyboard was before the hotkey moved it into the region. */
  cameFrom: { current: HTMLElement | null };
  /** The family's words in the language in force, with this region's `messages` laid over them. */
  t: FamilyTranslator<ToastMessages>;
}

const ToastRegionContext = createContext<ToastRegionContextValue | undefined>(undefined);

/** What the region around this part is. A message outside one has no queue. */
export function useToastRegion(): ToastRegionContextValue {
  const context = useContext(ToastRegionContext);
  if (context === undefined) {
    throw new Error('Toast and its parts have to be rendered inside a ToastRegion.');
  }
  return context;
}

/**
 * A hotkey is written the way a reader would say it: `F6`, `Alt+T`, `Shift+F8`.
 * Comparing `event.key` is what makes it work on a layout whose `T` is not
 * where a US keyboard puts it.
 */
function matchesHotkey(event: KeyboardEvent, hotkey: string): boolean {
  const parts = hotkey.toLowerCase().split('+');
  const key = parts.at(-1) ?? '';
  const wants = (name: string) => parts.includes(name);

  return (
    event.key.toLowerCase() === key &&
    event.altKey === wants('alt') &&
    event.ctrlKey === wants('ctrl') &&
    event.shiftKey === wants('shift') &&
    event.metaKey === wants('meta')
  );
}

/**
 * The place transient messages appear, and the only part of this family a page
 * renders directly.
 *
 * **It is a landmark, not a live region.** A live role on a box holding a Close
 * and an Undo is read with both buttons inside the sentence, and a region
 * created in the same task as its text is silent under ARIA 1.2 §6.4. The
 * words are spoken by `packages/core/src/live-announcer`; this element is what
 * a reader navigates to, with the hotkey or with their own landmark list.
 *
 * **It never takes focus on its own.** The APG's Alert pattern is explicit that
 * a message must not affect the keyboard, and the whole of this family's claim
 * on it is one key the reader presses.
 */
export function ToastRegion({
  attach,
  children,
  container,
  defaultToasts,
  duration,
  hotkey,
  limit,
  messages,
  onToastsChange,
  pauseOnHover,
  pauseWhenHidden,
  placement,
  ref,
  stacking,
  swipe,
  toaster,
  toasts,
  ...nativeProps
}: ToastRegionProps) {
  const defaults = useToastDefaults();
  const shared = useToaster();
  const t = useMessages(toastMessages, messages);

  const resolvedAttach = attach ?? defaults.attach;
  const resolvedPlacement = placement ?? defaults.placement;
  /* `auto` is a pile on a phone, where a column of messages fills the screen. */
  const askedStacking = stacking ?? defaults.stacking;
  const phone = useMediaQuery(askedStacking === 'auto' ? SHEET_QUERY : null);
  const resolvedStacking = askedStacking === 'auto' ? (phone ? 'stack' : 'list') : askedStacking;
  const resolvedSwipe = swipe ?? defaults.swipe;
  const resolvedHotkey = hotkey ?? defaults.hotkey;

  /**
   * A region the consumer's own array feeds cannot share the shared store: the
   * mode is decided once, for the life of the store, and the shared one is
   * uncontrolled by construction.
   */
  const controlled = toasts !== undefined;
  const [own] = useState(() =>
    controlled
      ? createToastStore<ToastContent>({
          toasts,
          limit: limit ?? defaults.limit,
          duration: duration ?? defaults.duration,
        })
      : null,
  );
  const store = own ?? (toaster ?? shared).store;

  useEffect(() => {
    store.configure({
      limit: limit ?? defaults.limit,
      duration: duration ?? defaults.duration,
      pauseOnHover: pauseOnHover ?? defaults.pauseOnHover,
      pauseWhenHidden: pauseWhenHidden ?? defaults.pauseWhenHidden,
    });
  }, [
    store,
    limit,
    duration,
    pauseOnHover,
    pauseWhenHidden,
    defaults.limit,
    defaults.duration,
    defaults.pauseOnHover,
    defaults.pauseWhenHidden,
  ]);

  useEffect(() => {
    if (onToastsChange === undefined) return;
    return store.onRequest((request) => onToastsChange(request.value, request));
  }, [store, onToastsChange]);

  useEffect(() => {
    if (controlled) store.sync(toasts);
  }, [store, controlled, toasts]);

  const seed = useRef(controlled ? [] : (defaultToasts ?? []));
  useEffect(() => {
    for (const message of seed.current) store.show(message);
    seed.current = [];
  }, [store]);

  useEffect(() => () => own?.destroy(), [own]);

  const snapshot = useSyncExternalStore(
    store.subscribe,
    () => store.snapshot,
    () => store.snapshot,
  );

  const [node, setNode] = useState<HTMLElement | null>(null);
  const [origin, setOrigin] = useState<HTMLElement | null>(null);
  const [portal, setPortal] = useState<Element | null>(null);
  const cameFrom = useRef<HTMLElement | null>(null);

  /**
   * A portalled region inherits nothing from where it was written, so the
   * layer carries the four attributes of the region it came from. Every
   * surveyed implementation loses the theme here; in a library with one theme
   * that is invisible, and this one has three schemes and three densities.
   */
  useEffect(() => {
    if (resolvedAttach !== 'portal') {
      setPortal(null);
      return;
    }
    const handle = createPortalRoot({ origin, container: container ?? null });
    setPortal(handle.container);
    return () => handle.release();
  }, [resolvedAttach, origin, container]);

  /** The one key this family binds, and the only thing that moves focus here. */
  useEffect(() => {
    const doc = node?.ownerDocument ?? origin?.ownerDocument;
    if (!doc || snapshot.visible.length === 0) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (!matchesHotkey(event, resolvedHotkey)) return;
      const first = node?.querySelector<HTMLElement>('[data-part="item"]');
      if (!first) return;
      event.preventDefault();
      const active = doc.activeElement;
      cameFrom.current = active instanceof HTMLElement && !node?.contains(active) ? active : null;
      first.focus();
    };

    doc.addEventListener('keydown', onKeyDown);
    return () => doc.removeEventListener('keydown', onKeyDown);
  }, [node, origin, resolvedHotkey, snapshot.visible.length]);

  /**
   * Where the keyboard goes when the message it was in is taken away — by its
   * own control, or by a consumer's state update. Only React Aria answers this
   * at all, and only for its own close button; the third step, when no message
   * is left, is the one that is missing everywhere.
   */
  useEffect(() => {
    if (node === null) return;
    const handle = createRemovalFocus(node, {
      itemSelector: '[data-part="item"]',
      fallback: () => cameFrom.current,
    });
    return () => handle.destroy();
  }, [node]);

  const reach = useToastReach(store, snapshot.paused, nativeProps);
  useToastKeyboardInset(node, resolvedAttach !== 'inline');

  /**
   * Measured before the frame is painted, in both arrangements: every message
   * is positioned, and a message that has not been measured has no place.
   */
  const leaving = snapshot.visible.map((message) => message.status === 'closing');
  useLayoutEffect(() => {
    if (node === null) return;
    return observeToastPile(
      node,
      snapshot.visible.map((message) => message.status === 'closing'),
    );
  }, [node, snapshot.visible]);
  const indices = pileIndices(leaving);

  const style = {
    ...(nativeProps.style ?? {}),
    '--slotted-toast-count': snapshot.visible.length,
    '--slotted-toast-play-state': snapshot.paused ? 'paused' : 'running',
  } as CSSProperties;

  const region = (
    <ToastRegionContext.Provider
      value={{
        store,
        defaults,
        swipe: resolvedSwipe,
        swipeThreshold: defaults.swipeThreshold,
        placement: resolvedPlacement,
        cameFrom,
        t,
      }}
    >
      <section
        aria-label={t('label')}
        {...withSelectorKey(nativeProps, 'part', 'root')}
        data-attach={resolvedAttach}

        data-placement={resolvedPlacement}
        data-stacking={resolvedStacking}
        data-swipe={String(resolvedSwipe)}
        data-ui="toast"
        data-ui-toast=""
        {...(reach.expanded ? { 'data-expanded': '' } : {})}
        onBlur={reach.onBlur}
        onFocus={reach.onFocus}
        onPointerEnter={reach.onPointerEnter}
        onPointerLeave={reach.onPointerLeave}
        ref={(element: HTMLElement | null) => {
          setNode(element);
          if (typeof ref === 'function') ref(element as HTMLElement & null);
          else if (ref) ref.current = element as HTMLElement & null;
        }}
        role="region"
        style={style}
        tabIndex={nativeProps.tabIndex ?? -1}
      >
        <ol data-part="list" data-part-list="">
          {snapshot.visible.map((message, index) =>
            children ? (
              children(message)
            ) : (
              <Toast index={indices[index] ?? index} key={message.id} message={message} />
            ),
          )}
        </ol>
      </section>
    </ToastRegionContext.Provider>
  );

  /**
   * The marker is private DOM and it is the only thing this family renders
   * where it was written. It exists so the portalled region has an element to
   * read the theme, the scheme, the density and the direction from; without
   * one, a region opened inside a dark panel renders light at the end of the
   * document.
   */
  const marker = (
    <span
      aria-hidden="true"
      hidden
      ref={setOrigin}
      style={{ display: 'none' }}
      data-slotted-toast-origin=""
    />
  );

  if (resolvedAttach !== 'portal') return region;

  return (
    <>
      {marker}
      {portal === null ? null : createPortal(region, portal)}
    </>
  );
}

/** How many messages are waiting behind the limit, for a page that says so. */
export function useToastQueue(): { visible: number; queued: number; paused: boolean } {
  const { store } = useToastRegion();
  const snapshot = useSyncExternalStore(
    store.subscribe,
    () => store.snapshot,
    () => store.snapshot,
  );
  return {
    visible: snapshot.visible.length,
    queued: snapshot.queued.length,
    paused: snapshot.paused,
  };
}

export type { ToastMessage };
