import { caretRect } from '@slotted/core/caret-rect';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { FULL_ROW, keepInView, rowShape } from '@slotted/core/mentions';
import type { MentionItem, MentionsHandle, MentionsState, RowShape } from '@slotted/core/mentions';
import { isPointerAtRest } from '@slotted/core/pointer-intent';
import { createPortalRoot } from '@slotted/core/portal';
import { createPositioner } from '@slotted/core/positioner';
import type { PositionerHandle } from '@slotted/core/positioner';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { createPortal } from 'react-dom';

import { MentionsRow } from './mentions-row';
import { MentionsStatusRows } from './mentions-status';
import type { MentionsRowContext } from './mentions.types';

export interface MentionsListProps<T extends MentionItem> {
  state: MentionsState<T>;
  handle: RefObject<MentionsHandle<T> | null>;
  textarea: HTMLTextAreaElement | null;
  listId: string;
  renderItem: ((item: T, context: MentionsRowContext) => ReactNode) | undefined;
  words: {
    suggestions: string;
    empty: string;
    error: string;
    retry: string;
    results: (count: number) => string;
  };
}

/** The list at the caret, in a portal so a clipping frame does not cut it. */
export function MentionsList<T extends MentionItem>(props: MentionsListProps<T>) {
  const { state, handle, textarea, listId, renderItem, words } = props;
  const [container, setContainer] = useState<Element | null>(null);
  const [layer, setLayer] = useState<HTMLDivElement | null>(null);
  const positioner = useRef<PositionerHandle | null>(null);
  const shapes = useRef(new Map<string, RowShape>());
  const start = useRef(state.start);
  start.current = state.start;

  useLayoutEffect(() => {
    if (!state.open || textarea === null) return;

    const portal = createPortalRoot({ origin: textarea });
    setContainer(portal.container);

    return () => {
      portal.release();
      setContainer(null);
    };
  }, [state.open, textarea]);

  useLayoutEffect(() => {
    if (layer === null || textarea === null) return;

    const anchor = { getBoundingClientRect: () => caretRect(textarea, start.current) };
    const placed = createPositioner(anchor, layer, {
      align: 'start',
      boundaryPadding: 8,
      flip: true,
      shift: true,
      side: 'bottom',
      sideOffset: 4,
    });
    positioner.current = placed;
    void placed.update().then(() => {
      if (positioner.current === placed) layer.setAttribute('data-open', '');
    });

    return () => {
      placed.destroy();
      positioner.current = null;
    };
  }, [layer, textarea]);

  useLayoutEffect(() => {
    void positioner.current?.update();
  }, [state.start, state.items.length, state.status]);

  useEffect(() => {
    if (state.status !== 'ready' || state.trigger === undefined || state.items.length === 0) return;

    shapes.current.set(state.trigger, rowShape(state.items));
  }, [state.status, state.trigger, state.items]);

  useEffect(() => {
    const content = layer?.querySelector<HTMLElement>('[data-part="content"]');
    const row = layer?.querySelector<HTMLElement>(`[id="${listId}-${state.active}"]`);
    if (content != null && row != null) keepInView(content, row);
  }, [layer, listId, state.active]);

  useEffect(() => {
    if (!state.open || state.status === 'idle' || state.status === 'loading') return;

    const message = state.status === 'error' ? words.error : words.results(state.items.length);
    getLiveAnnouncer(textarea?.ownerDocument).announce(message);
  }, [state.open, state.status, state.items, textarea, words]);

  if (!state.open || container === null) return null;

  const context = { query: state.query, trigger: state.trigger ?? '' };

  return createPortal(
    <div
      data-part="positioner"
      data-part-positioner=""
      data-ui="mentions"
      data-ui-mentions=""
      ref={setLayer}
    >
      <div
        aria-busy={state.status === 'loading' || undefined}
        aria-label={words.suggestions}
        data-loading={state.status === 'loading' || undefined}
        data-part="content"
        data-part-content=""
        data-trigger={state.trigger}
        id={listId}
        role="listbox"
      >
        {state.items.map((item, index) => (
          <div
            aria-disabled={item.disabled === true || undefined}
            aria-selected={index === state.active}
            data-current={index === state.active || undefined}
            data-disabled={item.disabled === true || undefined}
            data-part="item"
            data-part-item=""
            id={`${listId}-${index}`}
            key={item.id}
            role="option"
            onClick={() => handle.current?.select(index)}
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={(event) => {
              if (!isPointerAtRest(event.nativeEvent)) handle.current?.setActive(index);
            }}
          >
            {renderItem === undefined ? (
              <MentionsRow item={item} query={state.query} />
            ) : (
              renderItem(item, context)
            )}
          </div>
        ))}

        <MentionsStatusRows
          count={state.items.length}
          empty={words.empty}
          error={words.error}
          retry={words.retry}
          shape={shapes.current.get(state.trigger ?? '') ?? FULL_ROW}
          status={state.status}
          onRetry={() => handle.current?.retry()}
        />
      </div>
    </div>,
    container,
  );
}
