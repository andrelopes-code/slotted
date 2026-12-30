import { CREATE_OPTION, RETRY_OPTION } from '@slotted/core/entity-picker';
import type { Entity } from '@slotted/core/entity-picker';
import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { createPortalRoot } from '@slotted/core/portal';
import { createPositioner } from '@slotted/core/positioner';
import type { PositionerHandle } from '@slotted/core/positioner';
import {
  createRowMetrics,
  listViewport,
  offsetForIndex,
  virtualWindow,
} from '@slotted/core/collection';
import { createPresence } from '@slotted/core/presence';
import type { PresenceHandle, PresenceStatus } from '@slotted/core/presence';
import { markStuckWithin } from '@slotted/core/sticky-header';
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { createPortal } from 'react-dom';

import { Highlight } from '../highlight';
import { Glyph, Icon } from '../icon';
import { useEntityPicker } from './entity-picker';
import { EntityFace } from './entity-picker-control';
import { EntityPickerSheetPanel } from './entity-picker-sheet-panel';
import { handleSheetKey } from './sheet-keys';
import { useEntityPickerSheet } from './use-entity-picker-sheet';

/**
 * An option refuses the press so focus stays on the input: an option cannot
 * hold focus, and a press on it would take focus to the body (CB11).
 */
function keepFocus(event: PointerEvent<HTMLElement>) {
  if (event.defaultPrevented) return;
  event.preventDefault();
}

function SkeletonRow() {
  return (
    <div>
      <span
        data-loading=""
        data-part="root"
        data-part-root=""
        data-shape="circle"
        data-size="xs"
        data-ui="skeleton"
        data-ui-skeleton=""
      />
      <span
        data-loading=""
        data-part="root"
        data-part-root=""
        data-shape="text"
        data-ui="skeleton"
        data-ui-skeleton=""
      />
      <span
        data-loading=""
        data-part="root"
        data-part-root=""
        data-shape="text"
        data-ui="skeleton"
        data-ui-skeleton=""
      />
    </div>
  );
}

/** Above this many options in one run, only the ones in view are drawn. */
const VIRTUALIZE_FROM = 100;
const ESTIMATED_ROW_HEIGHT = 48;
const OVERSCAN = 6;

/**
 * The layer and the list.
 *
 * `status` is the live region: the count once the source has answered, the
 * minimum length while the query is shorter, the wait, the failure. The
 * skeleton beside it is hidden from assistive technology.
 */
export function EntityPickerPopup() {
  const picker = useEntityPicker();
  const { t, search } = picker;
  const headingPrefix = useId();

  const [layerNode, setLayerNode] = useState<HTMLElement | null>(null);
  const [surfaceNode, setSurfaceNode] = useState<HTMLElement | null>(null);
  const [panelNode, setPanelNode] = useState<HTMLDivElement | null>(null);
  const [container, setContainer] = useState<Element | null>(null);
  const [status, setStatus] = useState<PresenceStatus>('unmounted');
  /**
   * The reader is about to open the popup: the field took focus or a press.
   * The portal's layer is made then, because making it reads the field's
   * computed style, and a read in the open's own task is a style recalculation
   * the first frame waits for.
   */
  const [warm, setWarm] = useState(false);
  const presence = useRef<PresenceHandle | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const latest = useRef(picker);
  latest.current = picker;

  useEffect(() => {
    const handle = createPresence({ present: latest.current.open, onStatusChange: setStatus });
    presence.current = handle;
    setStatus(handle.status);
    return () => {
      handle.destroy();
      presence.current = null;
    };
  }, []);

  useEffect(() => presence.current?.sync(picker.open), [picker.open]);
  useEffect(() => presence.current?.setNode(layerNode), [layerNode]);

  const heading = useEntityPickerSheet(layerNode, panelNode, surfaceNode, presence);

  /* `data-stuck` on a group label while rows pass under it: only then does it
     paint a surface of its own. */
  useEffect(
    () =>
      surfaceNode === null ? undefined : markStuckWithin(surfaceNode, '[data-part-group-label]'),
    [surfaceNode],
  );

  /** Open renders the popup in the commit that opens it. */
  const mounted = picker.open || status !== 'unmounted';

  useEffect(() => {
    const field = picker.inputNode;
    if (field === null || warm) return undefined;
    const prepare = () => setWarm(true);
    field.addEventListener('focusin', prepare);
    field.addEventListener('pointerdown', prepare);
    return () => {
      field.removeEventListener('focusin', prepare);
      field.removeEventListener('pointerdown', prepare);
    };
  }, [picker.inputNode, warm]);

  const layered = mounted || warm;
  useLayoutEffect(() => {
    if (!layered) {
      setContainer(null);
      return;
    }
    const handle = createPortalRoot({ origin: picker.inputNode, disabled: !picker.portal });
    setContainer(handle.container);
    return () => handle.release();
  }, [layered, picker.inputNode, picker.portal]);

  const { side, sheet, strategy, width, controlNode } = picker;

  /* The anchor is the frame, not the root: the popup lines up with the text
     and not with the scope in front of it. */
  const positioner = useRef<PositionerHandle | null>(null);

  /**
   * `data-open` is written by the measurement that places the popup, on the
   * element, in the task that opened it: the position, the side and the open
   * state reach one style update together. A render to say "positioned" was a
   * frame of its own.
   */
  const place = useCallback((handle: PositionerHandle, layer: HTMLElement) => {
    void handle.update().then(() => {
      if (positioner.current !== handle || !latest.current.open) return;
      layer.setAttribute('data-open', '');
    });
  }, []);

  useLayoutEffect(() => {
    if (layerNode === null || controlNode === null || sheet) return;
    const handle = createPositioner(controlNode, layerNode, {
      align: 'start',
      alignOffset: 0,
      boundaryPadding: 8,
      flip: true,
      hideWhenDetached: true,
      matchWidth: width === 'anchor',
      /* Four rows: below that the list is a slot, and the other side opens. */
      minRoom: 160,
      shift: true,
      side,
      sideOffset: 4,
      strategy,
    });
    positioner.current = handle;
    if (latest.current.open) place(handle, layerNode);
    return () => {
      handle.destroy();
      positioner.current = null;
      layerNode.removeAttribute('data-open');
    };
  }, [controlNode, layerNode, place, sheet, side, strategy, width]);

  useLayoutEffect(() => {
    const handle = positioner.current;
    if (handle === null || layerNode === null) return;
    if (picker.open) place(handle, layerNode);
    else layerNode.removeAttribute('data-open');
  }, [layerNode, picker.open, place]);

  useEffect(() => {
    if (layerNode === null || !picker.open || controlNode === null || sheet) return;
    const layer = createDismissableLayer(layerNode, {
      branches: [controlNode],
      escape: true,
      focusOutside: false,
      modal: false,
      outsidePress: true,
      scrollLock: false,
      onDismiss: (request) => {
        latest.current.setOpen(
          false,
          request.reason === 'escape' ? 'escape' : 'outsidePress',
          request.source,
        );
      },
    });
    return () => layer.destroy();
  }, [controlNode, layerNode, picker.open, sheet]);

  /**
   * Where the highlight lands as the popup opens, and where it goes when a
   * new answer takes the highlighted option away: the option that took its
   * place is not guessed at, the highlight simply leaves.
   */
  const keys = picker.options.map((option) => option.key).join('\u0001');
  useLayoutEffect(() => {
    const state = latest.current;
    if (!state.open) return;
    const options = state.options;
    const entry = state.entry.current;
    if (entry !== 'keep') {
      const enabled = options.filter((option) => !option.disabled);
      const target =
        entry === 'last'
          ? enabled[enabled.length - 1]
          : entry === 'selected'
            ? (options.find((option) => state.chosen.includes(option.key)) ?? undefined)
            : enabled[0];
      if (target !== undefined || entry !== 'selected') {
        state.entry.current = 'keep';
        if (target !== undefined) state.setHighlighted(target.key, 'keyboard');
      }
      return;
    }
    if (state.highlighted !== null && !options.some((option) => option.key === state.highlighted)) {
      state.setHighlighted(null, 'keyboard');
    }
  }, [keys, picker.open]);

  useEffect(() => {
    if (surfaceNode === null || picker.highlighted === null) return;
    const option = surfaceNode.ownerDocument.getElementById(picker.optionId(picker.highlighted));
    if (typeof option?.scrollIntoView === 'function') option.scrollIntoView({ block: 'nearest' });
  }, [picker, picker.highlighted, surfaceNode]);

  /* The failure is said once, by the announcer: the sentence is already on
     the surface, and the live region beside it would print it twice. */
  const failedNow = search.status === 'error';
  useEffect(() => {
    if (!failedNow || !latest.current.open) return;
    getLiveAnnouncer(latest.current.inputNode?.ownerDocument).announce(latest.current.t('error'), {
      repeat: true,
    });
  }, [failedNow]);

  /* The last row came into view: the next page, if there is one. */
  useEffect(() => {
    const target = sentinel.current;
    /* A sheet scrolls as one with its layer, not in its list. */
    const root = sheet ? layerNode : surfaceNode;
    if (target === null || root === null || !search.hasMore) return;
    if (typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) latest.current.session.more();
      },
      { root },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [layerNode, search.hasMore, search.items.length, sheet, surfaceNode]);

  /* ── Windowing ──────────────────────────────────────────────────────── */

  /**
   * A list with no section headings is one run of options, and above 100 of
   * them only the ones in view are drawn, with a spacer standing for the
   * rest: 500 records with faces were all rendered on every keystroke. Rows
   * are counted at `estimatedRowHeight` until drawn, then at what they
   * measured. A list with headings is drawn whole.
   */
  const flat = useMemo(
    () => (picker.sections.headings ? null : picker.sections.sections.flatMap((s) => s.entities)),
    [picker.sections],
  );
  const windowing =
    flat !== null && (picker.props.virtualize ?? flat.length > VIRTUALIZE_FROM) !== false;
  const estimate = picker.props.estimatedRowHeight ?? ESTIMATED_ROW_HEIGHT;
  const [heights] = useState(() => new Map<string, number>());
  const [measured, setMeasured] = useState(0);
  const [viewport, setViewport] = useState({ offset: 0, size: 0 });
  const rowObserver = useRef<ResizeObserver | null>(null);

  useLayoutEffect(() => {
    if (!windowing || surfaceNode === null) return undefined;
    const scroller = sheet ? layerNode : null;
    const source = scroller ?? surfaceNode;
    const read = () => setViewport(listViewport(surfaceNode, scroller));
    read();
    source.addEventListener('scroll', read, { passive: true });
    const viewportObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(read);
    viewportObserver?.observe(source);
    rowObserver.current =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver((entries) => {
            let changed = false;
            for (const entry of entries) {
              const key = (entry.target as HTMLElement).dataset['value'];
              const size = (entry.target as HTMLElement).offsetHeight;
              if (key === undefined || size === 0 || heights.get(key) === size) continue;
              heights.set(key, size);
              changed = true;
            }
            if (changed) setMeasured((count) => count + 1);
          });
    return () => {
      source.removeEventListener('scroll', read);
      viewportObserver?.disconnect();
      rowObserver.current?.disconnect();
      rowObserver.current = null;
    };
  }, [heights, layerNode, sheet, surfaceNode, windowing]);

  const metrics = useMemo(
    () =>
      windowing && flat !== null
        ? createRowMetrics(flat.map((entity) => heights.get(entity.id) ?? estimate))
        : undefined,
    /* `measured` is the version of `heights`, which is mutated in place. */
    [estimate, flat, heights, measured, windowing],
  );
  const slice =
    metrics === undefined || flat === null
      ? null
      : virtualWindow({
          itemCount: flat.length,
          metrics,
          overscan: OVERSCAN,
          scrollOffset: viewport.offset,
          viewportSize: viewport.size,
        });

  /* The keyboard reaches an option the window has not drawn: the list is
     scrolled to it first, and the window follows the scroll. */
  const highlightedIndex =
    flat === null || picker.highlighted === null
      ? -1
      : flat.findIndex((entity) => entity.id === picker.highlighted);
  const revealed = useRef('');
  useLayoutEffect(() => {
    if (highlightedIndex < 0) {
      revealed.current = '';
      return;
    }

    if (slice === null || surfaceNode === null || metrics === undefined) return;

    /* Once per highlight and answer: a scroll that carries the highlighted row away is the reader's. */
    const mark = `${picker.query}\u0000${String(picker.highlighted)}`;
    if (mark === revealed.current) return;

    revealed.current = mark;
    if (highlightedIndex >= slice.startIndex && highlightedIndex < slice.endIndex) return;
    const scroller = sheet ? layerNode : null;
    const current = listViewport(surfaceNode, scroller);
    const target = offsetForIndex({
      index: highlightedIndex,
      itemCount: flat?.length ?? 0,
      metrics,
      scrollOffset: current.offset,
      viewportSize: current.size,
      align: 'nearest',
    });
    (scroller ?? surfaceNode).scrollTop += target - current.offset;
    setViewport(listViewport(surfaceNode, scroller));
  }, [
    flat,
    highlightedIndex,
    layerNode,
    metrics,
    picker.highlighted,
    picker.query,
    sheet,
    slice,
    surfaceNode,
  ]);

  const measure = useCallback((node: HTMLDivElement | null) => {
    if (node !== null) rowObserver.current?.observe(node);
  }, []);

  if (!mounted) return null;

  const records = picker.options.filter(
    (option) => option.key !== CREATE_OPTION && option.key !== RETRY_OPTION,
  ).length;
  const firstPage = search.status === 'loading' && search.items.length === 0;
  const refreshing = search.status === 'loading' && search.items.length > 0 && search.indicator;
  const failed = search.status === 'error';
  const empty =
    records === 0 &&
    !picker.offerCreate &&
    !failed &&
    !firstPage &&
    search.status !== 'waiting' &&
    search.status !== 'short';

  /* The rows of a wait say it to the eye; the status keeps saying it to a screen reader. */
  const waiting = search.indicator && (firstPage || search.loadingMore);
  const message = (() => {
    if (search.status === 'short') {
      return t('minQuery', { count: picker.props.minQueryLength ?? 0 });
    }
    if (failed) return null;
    if (waiting) return t('loading');
    if (search.status === 'ready' && picker.query !== '') {
      return t('count', { count: search.total ?? search.items.length });
    }
    return null;
  })();

  const option = (entity: Entity, position?: number) => {
    const key = entity.id;
    const selected = picker.chosen.includes(key);
    const current = picker.highlighted === key;
    const disabled =
      picker.options.find((candidate) => candidate.key === key)?.disabled ??
      entity.disabled === true;
    const choose = (event: MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      picker.activate(key, 'pointer', event.nativeEvent);
      /* In a sheet the field is behind the scrim, and focus on it raises the keyboard. */
      if (!picker.sheet) picker.inputNode?.focus({ preventScroll: true });
    };
    const content =
      picker.props.renderOption !== undefined ? (
        picker.props.renderOption(entity, { current, disabled, query: picker.query, selected })
      ) : (
        <>
          <span data-part="label" data-part-label="">
            {picker.highlightMatch && picker.query !== '' ? (
              <Highlight locale={picker.locale} query={picker.query} text={entity.label} />
            ) : (
              entity.label
            )}
          </span>
          {entity.description === undefined ? null : (
            <span data-part="description" data-part-description="">
              {entity.description}
            </span>
          )}
          {entity.meta === undefined ? null : (
            <span data-part="meta" data-part-meta="">
              {entity.meta}
            </span>
          )}
        </>
      );
    return (
      <div
        aria-disabled={disabled ? true : undefined}
        aria-selected={selected}
        data-part="item"
        data-part-item=""
        data-value={key}
        id={picker.optionId(key)}
        key={key}
        onClick={choose}
        onPointerDown={keepFocus}
        onPointerEnter={(event) => {
          if (!disabled) picker.setHighlighted(key, 'pointer', event.nativeEvent);
        }}
        onPointerMove={(event) => {
          if (!disabled) picker.setHighlighted(key, 'pointer', event.nativeEvent);
        }}
        role="option"
        {...(position === undefined
          ? {}
          : { 'aria-posinset': position + 1, 'aria-setsize': flat?.length ?? 0, ref: measure })}
        {...(current ? { 'data-current': '' } : {})}
        {...(selected ? { 'data-selected': '' } : {})}
        {...(disabled ? { 'data-disabled': '' } : {})}
      >
        {picker.media === 'avatar' && entity.avatar !== null ? (
          <span data-part="media" data-part-media="">
            <EntityFace entity={entity} locale={picker.locale} />
          </span>
        ) : null}
        {content}
        <span data-part="indicator" data-part-indicator="">
          <Icon>
            <Glyph name="check" />
          </Icon>
        </span>
      </div>
    );
  };

  const offer = (
    key: string,
    label: string,
    onPress: (event: MouseEvent<HTMLDivElement>) => void,
  ) => (
    <div
      aria-selected={false}
      data-part="item"
      data-part-item=""
      data-value={key}
      id={picker.optionId(key)}
      onClick={onPress}
      onPointerDown={keepFocus}
      onPointerEnter={(event) => picker.setHighlighted(key, 'pointer', event.nativeEvent)}
      onPointerMove={(event) => picker.setHighlighted(key, 'pointer', event.nativeEvent)}
      role="option"
      {...(key === CREATE_OPTION ? { 'data-create': '' } : { 'data-retry': '' })}
      {...(picker.highlighted === key ? { 'data-current': '' } : {})}
      {...(picker.creating && key === CREATE_OPTION ? { 'data-loading': '' } : {})}
    >
      <span aria-hidden="true" data-part="media" data-part-media="">
        <Icon>
          <Glyph name={key === CREATE_OPTION ? 'plus' : 'rotate-ccw'} />
        </Icon>
      </span>
      <span data-part="label" data-part-label="">
        {label}
      </span>
    </div>
  );

  /* A printable key goes on to the search field, which takes the character. */
  const handleListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (handleSheetKey(picker, event)) return;
    if (event.key.length !== 1 || event.altKey || event.ctrlKey || event.metaKey) return;

    panelNode?.querySelector<HTMLInputElement>("[data-part='search-input']")?.focus();
  };

  const { sections, headings } = picker.sections;
  const showRecords = !(failed && search.items.length === 0);
  /* Every answer draws its options inside a group per section, the windowed one
     included, so an option shown by two answers keeps its parent and its node. */
  const windowed = slice !== null && flat !== null && metrics !== undefined;

  /* In a sheet the list holds focus and names the highlighted option itself. */
  const sheetList = sheet
    ? {
        'aria-activedescendant':
          picker.highlighted === null ? undefined : picker.optionId(picker.highlighted),
        'aria-labelledby': `${picker.contentId}-heading`,
        'data-part': 'list',
        'data-part-list': '',
        onKeyDown: handleListKeyDown,
        tabIndex: -1,
      }
    : { 'data-part': 'content', 'data-part-content': '' };

  const listbox = (
    <div
      aria-busy={search.status === 'loading' ? true : undefined}
      aria-label={picker.props['aria-label']}
      aria-labelledby={picker.props['aria-labelledby']}
      {...sheetList}
      id={picker.contentId}
      ref={setSurfaceNode}
      role="listbox"
      {...(picker.multiple ? { 'aria-multiselectable': true } : {})}
      {...(refreshing ? { 'data-loading': '' } : {})}
    >
      {showRecords
        ? sections.map((section) => (
            <div
              data-part="group"
              data-part-group=""
              key={section.key}
              {...(headings
                ? { 'aria-labelledby': `${headingPrefix}${section.key}`, role: 'group' }
                : {})}
            >
              {headings ? (
                <div
                  data-part="group-label"
                  data-part-group-label=""
                  id={`${headingPrefix}${section.key}`}
                >
                  {section.label}
                </div>
              ) : null}
              {windowed ? (
                <div
                  aria-hidden="true"
                  key="before"
                  style={{ blockSize: slice.startOffset, gridColumn: '1 / -1' }}
                />
              ) : null}
              {windowed
                ? flat
                    .slice(slice.startIndex, slice.endIndex)
                    .map((entity, index) => option(entity, slice.startIndex + index))
                : section.entities.map(option)}
              {windowed ? (
                <div
                  aria-hidden="true"
                  key="after"
                  style={{
                    blockSize: slice.totalSize - metrics.offsetOf(slice.endIndex),
                    gridColumn: '1 / -1',
                  }}
                />
              ) : null}
            </div>
          ))
        : null}
      {firstPage && search.indicator ? (
        <div aria-hidden="true" data-part="placeholder" data-part-placeholder="">
          <SkeletonRow />
          <SkeletonRow />
          <SkeletonRow />
        </div>
      ) : null}
      {search.loadingMore && search.indicator ? (
        <div aria-hidden="true" data-part="more" data-part-more="">
          <SkeletonRow />
        </div>
      ) : null}
      <div ref={sentinel} />
      {picker.offerCreate
        ? offer(CREATE_OPTION, t('create', { query: picker.query.trim() }), (event) =>
            picker.activate(CREATE_OPTION, 'pointer', event.nativeEvent),
          )
        : null}
      {failed ? (
        <div data-part="error" data-part-error="">
          <span aria-hidden="true" data-part="error-mark" data-part-error-mark="">
            <Icon>
              <Glyph name="circle-alert" />
            </Icon>
          </span>
          <span data-part="error-title" data-part-error-title="">
            {t('error')}
          </span>
          <span data-part="error-hint" data-part-error-hint="">
            {t('errorHint')}
          </span>
        </div>
      ) : null}
      {failed
        ? offer(RETRY_OPTION, t('retry'), () => {
            picker.retry();
            if (!picker.sheet) picker.inputNode?.focus({ preventScroll: true });
          })
        : null}
      {empty ? (
        <div data-part="empty" data-part-empty="">
          {t('empty')}
        </div>
      ) : null}
      <div
        aria-live="polite"
        data-part="status"
        data-part-status=""
        role="status"
        {...(waiting ? { 'data-loading': '' } : {})}
      >
        {message}
      </div>
    </div>
  );

  const element = (
    <div
      data-align="start"
      data-part="positioner"
      data-part-positioner=""
      data-presentation={sheet ? 'sheet' : 'popover'}
      data-size={picker.size}
      data-ui="entity-picker"
      data-ui-entity-picker=""
      data-width={picker.width}
      ref={setLayerNode}
      {...(sheet ? { 'data-sheet': 'panel' } : {})}
      {...(picker.open ? {} : { inert: true })}
    >
      {sheet && <div aria-hidden="true" data-part="backdrop" data-part-backdrop="" />}
      {sheet && <EntityPickerSheetPanel heading={heading} list={listbox} panelRef={setPanelNode} />}
      {!sheet && listbox}
    </div>
  );

  return container === null ? element : createPortal(element, container);
}
