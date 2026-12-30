/**
 * Whether a layer should still be open, and what the page behind it may do
 * while it is.
 *
 * Three things decide that an overlay is over: Escape, a press somewhere else,
 * and focus leaving. Radix reports them as `onEscapeKeyDown`,
 * `onPointerDownOutside` and `onFocusOutside`, and every consumer then writes
 * the same function three times. Here there is one request carrying one reason
 * from the closed vocabulary of `docs/state-and-events.md`, which calls two
 * events for one transition "the same failure stated twice".
 *
 * The hard part is not any of the three. It is the word *outside*: a submenu is
 * outside its parent menu in the DOM — it was portalled to the end of the body
 * — and inside it in every sense that matters. Each layer therefore records the
 * layer that was topmost when it opened, and a press is inside a layer when it
 * lands on that layer, on a node the layer claims, or anywhere inside a layer
 * descended from it. That is what makes `docs/component-features.md` §3's rule
 * a mechanism instead of an intention. A node that stands over every layer
 * (`over-layers`) is inside all of them.
 *
 * The module reports and never closes. The family owns its open state, so a
 * dismissal is a request it may refuse — and a layer that refuses stops the
 * request from reaching the layers underneath it, because a layer left standing
 * on an ancestor that closed is worse than one that would not close.
 *
 * Focus containment and restoration are not here. They are `focus`'s, and two
 * modules answering one question is the failure this file avoids elsewhere.
 */

import { afterLayout } from '../measure/after-layout';
import { PORTAL_ROOT_ATTRIBUTE } from '../portal';
import { holdsNodeOverLayers, onStandOverLayers, standsOverLayers } from './over-layers';

/** The subset of the closed reason vocabulary a layer can be dismissed for. */
export type DismissReason = 'escape' | 'outsidePress' | 'blur' | 'back' | 'programmatic';

export interface DismissRequest {
  readonly reason: DismissReason;
  /** The event that caused it, where one exists. */
  readonly source?: Event | undefined;
  readonly cancelled: boolean;
  /** Refuses the dismissal. The layers below this one are not asked either. */
  cancel: () => void;
}

/** Whether a press lands outside. `true` for every press the layer does not own. */
export type OutsidePress = boolean | ((target: EventTarget | null, event: Event) => boolean);

export interface DismissableLayerOptions {
  /** Called once per dismissal, with the reason and the event behind it. */
  onDismiss: (request: DismissRequest) => void;
  /** Escape closes the topmost layer. Default `true`. */
  escape?: boolean;
  /** Default `true`. A predicate decides which outside presses count. */
  outsidePress?: OutsidePress;
  /** Which press decides. Default `pointerdown`. */
  outsidePressEvent?: 'pointerdown' | 'click';
  /** Focus leaving the layer dismisses it. Default `false`. */
  focusOutside?: boolean;
  /**
   * The platform's own way back — a phone's gesture, a browser's button —
   * dismisses the layer instead of leaving the page. Default `false`.
   *
   * Where the platform has `CloseWatcher`, the layer holds one watcher while
   * it stands, and its `close` is the gesture; the history is not touched.
   * The platform closes the newest watcher first, which is the topmost layer.
   * A watcher is ungrouped only when created after a press: a layer opened
   * without one shares the gesture with the layer opened before it.
   *
   * Elsewhere the layer holds one entry of the session history while it
   * stands: pushed when it opens, on the same URL and over the state that was
   * there, and taken back when it closes by any other path. A `popstate` that
   * leaves the entry is the gesture, and it reaches the topmost layer that
   * holds one; a layer that refuses puts its entry back. Nothing under the
   * layer sees the gesture, which is what a modal layer promises about
   * everything else.
   */
  back?: boolean;
  /**
   * Everything outside the layer becomes `inert`, except the nodes given to
   * `standOverLayers`. Default `false`.
   */
  modal?: boolean;
  /** Locks the document scroll. Defaults to whatever `modal` is. */
  scrollLock?: boolean;
  /** Nodes outside the layer that count as inside it — the trigger, first of all. */
  branches?: Iterable<Element>;
  /**
   * What a press is inside of, where that is less than the node. A dialog's
   * node is the whole frame — a scrim and a viewport around a panel — and the
   * frame is what carries the depth and the `inert` boundary; the panel is the
   * only part a press is *in*. Defaults to the node.
   */
  content?: Element;
}

export interface DismissableLayerHandle {
  /** Position in the document's stack, counting from zero. */
  readonly depth: number;
  readonly topmost: boolean;
  /** Claims a node as part of the layer. Returns the function that gives it back. */
  addBranch: (node: Element) => () => void;
  /** Dismisses from code, through the same request. */
  dismiss: (source?: Event) => void;
  /**
   * Puts the layer back on top of layers opened over it — a tour whose step
   * opened a dialog. It moves to the top of the stack and to the end of its
   * parent in the document, drops the `inert` a newer layer wrote on it or
   * its ancestors, writes its own again over them when it is modal, and takes
   * the layer that was topmost as its parent. The history entries keep their
   * order: the way back still reaches the newer layer first.
   */
  raise: () => void;
  destroy: () => void;
}

export interface ScrollLockHandle {
  release: () => void;
}

/**
 * The single stack, as a number a stylesheet can add to a token:
 * `z-index: calc(var(--slotted-z-index-popover) + var(--slotted-layer-depth))`.
 */
export const LAYER_DEPTH_PROPERTY = '--slotted-layer-depth';

interface Layer {
  node: HTMLElement;
  /** What a press is inside of: the node, or the part of it the consumer named. */
  content: Element;
  options: DismissableLayerOptions;
  /** The layer that was topmost when this one opened, or none. */
  parent: Layer | null;
  branches: Set<Element>;
  /** What a modal layer made inert, or none. */
  cover: Cover | null;
  releaseScroll: (() => void) | null;
  /** The history entry the layer holds, under `back`, or none. */
  entry: HistoryEntry | null;
  /** The close watcher the layer holds, under `back` where the platform has one, or none. */
  watcher: CloseWatcherLike | null;
}

/** The page a modal layer made inert. */
interface Cover {
  /** Gives a node that now stands over every layer its reach back. */
  exempt: (node: Element) => void;
  release: () => void;
}

/** The platform's close watcher (Chromium). TypeScript's DOM library does not declare it yet. */
interface CloseWatcherLike {
  onclose: ((event: Event) => void) | null;
  destroy: () => void;
}

type CloseWatcherConstructor = new () => CloseWatcherLike;

interface HistoryEntry {
  /** What the entry's state carries under `ENTRY_KEY`, so it is known again. */
  token: string;
  /** The state the entry was pushed over, restated when a refusal puts it back. */
  state: Record<string, unknown>;
  /** The location the entry was pushed at, which a navigation made while the layer stood changes. */
  href: string;
}

/** The key the layer's token stands under, beside whatever the router keeps. */
const ENTRY_KEY = '__slottedLayer';

interface DocumentStack {
  layers: Layer[];
  /**
   * Where the pointer went down, for the layers that wait for the click. A
   * click is dispatched wherever the pointer comes up, so a reader who selects
   * text in a panel and lets go over the scrim clicks the scrim — and a press
   * that began inside is not a press outside, whatever ends it.
   */
  pressStart: EventTarget | null;
  /**
   * The layers that stood when the pointer went down, for the same layers. A
   * tap that opens a sheet on focus raises its backdrop under the finger, and
   * the tap's own click lands there: a layer counts a pointer's click only
   * when it stood at that pointer's press.
   */
  pressed: ReadonlySet<Layer> | null;
  detach: () => void;
}

interface DocumentLock {
  count: number;
  overflow: string;
  padding: string;
  /** Cancels the lock's write while it waits for the layout. */
  pending?: (() => void) | undefined;
}

/** A closed layer's entry on its way out of the session history. */
interface Traversal {
  /** The layer has called `history.back()`: the next `popstate` is its own, not the reader's. */
  own: boolean;
  /** Whether it is still on its way, within the wait. */
  waiting: boolean;
  /** Settles when the traversal lands, or when none is made. */
  landed: Promise<void>;
  /** Ends the wait. */
  end: () => void;
}

interface SharedLayers {
  stacks: WeakMap<Document, DocumentStack>;
  locks: WeakMap<Document, DocumentLock>;
  /**
   * The traversal a closed layer's `history.back()` started, per document and
   * not per stack, until it lands. It is asynchronous, and a layer that pushed
   * its own entry before it landed — React mounting twice, a sheet closed as
   * another opens — had the traversal applied under it: the browser took the
   * page back past the new entry and the new layer read that as the reader's
   * gesture and closed as it opened. A layer that opens while one is on its
   * way pushes its entry once it has landed, so there is never an entry for it
   * to cross. The wait is bounded; the event of a traversal that lands after it is
   * still the layer's own.
   */
  traversals: WeakMap<Document, Traversal>;
  /** Where each entry was pushed that a layer left in the history when it closed under another. */
  left: Map<string, string>;
  /** Numbers the entries, so no two layers hold one token. */
  sequence: number;
}

/**
 * One record for the page and not for the module: an application that bundles
 * the library twice, or loads a second one beside it, still has one topmost
 * layer to answer Escape. The number is the shape's: change it with any of the
 * interfaces above, so that a copy never reads a record it does not know.
 */
const SHARED = Symbol.for('@slotted/core/layers/1');
const page = globalThis as { [SHARED]?: SharedLayers };
const shared = (page[SHARED] ??= {
  stacks: new WeakMap(),
  locks: new WeakMap(),
  traversals: new WeakMap(),
  left: new Map(),
  sequence: 0,
});
const { stacks, locks, traversals, left } = shared;

/** How long a layer that opens waits for the traversal of one that closed. */
const TRAVERSAL_WAIT = 500;

/* As the module loads, before a router: `onTraversal` says why. A server has no window. */
if (typeof window !== 'undefined') window.addEventListener('popstate', onTraversal, true);

function documentStack(doc: Document): DocumentStack {
  const existing = stacks.get(doc);
  if (existing) return existing;

  const state: DocumentStack = {
    layers: [],
    pressStart: null,
    pressed: null,
    detach: () => {},
  };

  const onKeyDown = (event: Event) => {
    /* A key ends the pointer sequence: a click the keyboard makes began nowhere. */
    state.pressStart = null;
    if (!answersFirst(state, event.target)) handleEscape(state, event as KeyboardEvent);
  };
  /* The Escape a node over the layers did not answer. */
  const onKeyLeft = (event: Event) => {
    if (answersFirst(state, event.target) && !event.defaultPrevented)
      handleEscape(state, event as KeyboardEvent);
  };
  const onPress = (event: Event) => handlePress(state, event);
  const onFocusIn = (event: Event) => handleFocusIn(state, event);
  const onPopState = (event: Event) => handlePopState(doc, state, event);
  const view = doc.defaultView;

  /* Capture, so a layer answers before a consumer's own handler stops the event. */
  doc.addEventListener('keydown', onKeyDown, true);
  doc.addEventListener('keydown', onKeyLeft);
  doc.addEventListener('pointerdown', onPress, true);
  doc.addEventListener('click', onPress, true);
  doc.addEventListener('focusin', onFocusIn, true);
  /* Capture for the same reason; Chromium calls a window's listeners in the order they were added. */
  view?.addEventListener('popstate', onPopState, true);

  const stopStanding = onStandOverLayers(doc, (node) => {
    for (const layer of state.layers) layer.cover?.exempt(node);
  });

  state.detach = () => {
    stopStanding();
    doc.removeEventListener('keydown', onKeyDown, true);
    doc.removeEventListener('keydown', onKeyLeft);
    doc.removeEventListener('pointerdown', onPress, true);
    doc.removeEventListener('click', onPress, true);
    doc.removeEventListener('focusin', onFocusIn, true);
    view?.removeEventListener('popstate', onPopState, true);
    stacks.delete(doc);
  };

  stacks.set(doc, state);
  return state;
}

function isDescendant(candidate: Layer, ancestor: Layer): boolean {
  let current = candidate.parent;
  while (current) {
    if (current === ancestor) return true;
    current = current.parent;
  }
  return false;
}

function claims(layer: Layer, target: Node): boolean {
  if (layer.content.contains(target)) return true;
  for (const branch of layer.branches) if (branch.contains(target)) return true;
  return false;
}

/** Inside the layer, a node it claims, a layer descended from it, or a node over every layer. */
function owns(state: DocumentStack, layer: Layer, target: EventTarget | null): boolean {
  if (!(target instanceof Node)) return false;
  if (claims(layer, target) || standsOverLayers(target)) return true;
  return state.layers.some((other) => isDescendant(other, layer) && claims(other, target));
}

function request(layer: Layer, reason: DismissReason, source?: Event): boolean {
  let cancelled = false;
  layer.options.onDismiss({
    reason,
    source,
    get cancelled() {
      return cancelled;
    },
    cancel() {
      cancelled = true;
    },
  });
  return !cancelled;
}

/**
 * Whether an Escape pressed there belongs to a node over the layers before it
 * belongs to them. A layer opened from a control of that node is over it.
 */
function answersFirst(state: DocumentStack, target: EventTarget | null): boolean {
  const top = state.layers.at(-1);
  const opened = top !== undefined && target instanceof Node && claims(top, target);

  return standsOverLayers(target) && !opened;
}

function handleEscape(state: DocumentStack, event: KeyboardEvent) {
  if (event.key !== 'Escape') return;
  /* Escape cancelling an IME composition closes none. */
  if (event.isComposing) return;
  /* Escape is the stack's: a close watcher answering it too would close a second layer. */
  if (state.layers.some((layer) => layer.watcher !== null)) event.preventDefault();
  /* A held key closes one layer. */
  if (event.repeat) return;

  const top = state.layers.at(-1);
  if (!top) return;
  /* A topmost layer that refuses Escape swallows it: the key belongs to the top. */
  if (top.options.escape === false) return;
  /* The key is answered: a region around the layer that reads `defaultPrevented` leaves it. */
  event.preventDefault();
  request(top, 'escape', event);
}

function handlePress(state: DocumentStack, event: Event) {
  if (event.type === 'pointerdown') {
    state.pressStart = event.target;
    state.pressed = new Set(state.layers);
  }
  const began = event.type === 'click' ? state.pressStart : null;
  const pressed = event.type === 'click' ? state.pressed : null;
  if (event.type === 'click') {
    state.pressStart = null;
    state.pressed = null;
  }

  /* Top down, so a submenu is asked before the menu it opened from. */
  for (const layer of [...state.layers].reverse()) {
    const inside =
      owns(state, layer, event.target) || (began !== null && owns(state, layer, began));
    if (inside) continue;

    const wanted = layer.options.outsidePressEvent ?? 'pointerdown';
    const outside = layer.options.outsidePress ?? true;
    const counts =
      event.type === wanted &&
      outside !== false &&
      (event.type !== 'click' || stoodAtPress(layer, event, pressed)) &&
      (typeof outside !== 'function' || outside(event.target, event));
    if (counts && !request(layer, 'outsidePress', event)) return;

    /* A modal layer covers the layers under it: a press outside it is not a press on them. */
    if (layer.options.modal === true) return;
  }
}

/**
 * Whether a click may close a layer: one a pointer made counts only when the
 * layer stood as that pointer went down. A click no pointer made — a key's, a
 * script's, `detail` 0 — began nowhere and counts.
 */
function stoodAtPress(layer: Layer, event: Event, pressed: ReadonlySet<Layer> | null): boolean {
  const byPointer = 'detail' in event && typeof event.detail === 'number' && event.detail > 0;

  return !byPointer || pressed?.has(layer) === true;
}

function handleFocusIn(state: DocumentStack, event: Event) {
  for (const layer of [...state.layers].reverse()) {
    if (layer.options.focusOutside !== true) continue;
    if (owns(state, layer, event.target)) continue;
    if (!request(layer, 'blur', event)) return;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** The token the current history entry carries, or none. */
function currentToken(doc: Document): string | null {
  const current: unknown = doc.defaultView?.history?.state;
  const token = isRecord(current) ? current[ENTRY_KEY] : undefined;
  return typeof token === 'string' ? token : null;
}

/**
 * The layer holds a close watcher until it is destroyed. A layer that refuses
 * the gesture gets a new watcher, since the platform spends one per close.
 */
function watchClose(Watcher: CloseWatcherConstructor, layer: Layer) {
  const watcher = new Watcher();
  watcher.onclose = (event) => {
    layer.watcher = null;
    if (!request(layer, 'back', event)) watchClose(Watcher, layer);
  };
  layer.watcher = watcher;
}

/** The layer holds an entry of the session history until it is destroyed. */
function pushEntry(doc: Document, layer: Layer) {
  const history = doc.defaultView?.history;
  if (!history || typeof history.pushState !== 'function') return;
  const previous: unknown = history.state;
  shared.sequence += 1;
  const token = `slotted-layer-${shared.sequence}`;
  /* Over the state that was there: a router keeps its own bookkeeping in it. */
  const state = { ...(isRecord(previous) ? previous : {}), [ENTRY_KEY]: token };
  history.pushState(state, '');
  layer.entry = { token, state, href: doc.location.href };
}

/**
 * A `popstate` that left a layer's entry is the platform's way back. The
 * topmost layer holding an entry is asked, with the reason `back`; one that
 * refuses puts its entry back, so the page under it stays where it was. The
 * `popstate` of a closed layer's own traversal is not read: where the wait for
 * it is asked first, it does not arrive here.
 */
function handlePopState(doc: Document, state: DocumentStack, event: Event) {
  if (traversals.get(doc)?.own) return;

  const token = currentToken(doc);
  for (const layer of [...state.layers].reverse()) {
    if (layer.entry === null) continue;
    /* The entry is still the current one: nothing left it. */
    if (layer.entry.token === token) return;
    if (!request(layer, 'back', event)) {
      doc.defaultView?.history.pushState(layer.entry.state, '');
    }
    return;
  }
}

/**
 * Takes a closed layer's entry away, when it is still the current one. A
 * router that pushes a destination keeps the entry's state — the token with
 * it — so the token alone says the entry is current after the push, and the
 * `history.back()` that lands later would undo the navigation. A location
 * that is no longer the one the entry was pushed at says the page moved on:
 * the entry stays in the history as a step the reader's Back crosses unread.
 *
 * The question is asked again a task after the close. A press that closes
 * the layer and navigates closes it first, and a router that pushes from a
 * microtask pushes after the close. A layer that opens meanwhile waits, as for a
 * traversal on its way. A router that pushes later, once a loader is done,
 * pushes over the entry the layer went back to.
 *
 * An entry that is not the current one stands under another layer's. It is
 * remembered, and stepped over once the page is back on it. A page that moved
 * on forgets them all: the state its router carried along names them still.
 *
 * shortcut: a push between `history.back()` and its landing, a few
 * milliseconds, is undone; wait for the landing in a router's own hook if one is.
 */
function releaseEntry(doc: Document, layer: Layer) {
  const entry = layer.entry;
  layer.entry = null;
  if (entry === null) return;

  left.set(entry.token, entry.href);
  /* A traversal on its way steps over this entry too, once it lands on it. */
  if (traversals.get(doc)?.waiting) return;
  if (!standsOnLeft(doc)) {
    if (currentToken(doc) === entry.token) left.clear();
    return;
  }

  const traversal = awaitTraversal(doc);
  setTimeout(() => {
    if (!standsOnLeft(doc)) {
      left.clear();
      return traversal.end();
    }

    traversal.own = true;
    stepBack(doc);
  }, 0);
}

/** Whether the page is on an entry a closed layer pushed, at the location it was pushed at. */
function standsOnLeft(doc: Document): boolean {
  const token = currentToken(doc);

  return token !== null && left.get(token) === doc.location.href;
}

function stepBack(doc: Document) {
  left.delete(currentToken(doc) ?? '');
  doc.defaultView?.history.back();
}

/** Starts the wait for a traversal. */
function awaitTraversal(doc: Document): Traversal {
  const traversal: Traversal = {
    own: false,
    waiting: true,
    landed: Promise.resolve(),
    end: () => {},
  };

  traversal.landed = new Promise<void>((resolve) => {
    const settle = () => {
      traversal.waiting = false;
      resolve();
    };
    const timer = setTimeout(settle, TRAVERSAL_WAIT);

    traversal.end = () => {
      clearTimeout(timer);
      if (traversals.get(doc) === traversal) traversals.delete(doc);
      settle();
    };
  });
  /* The page's window listens already, and the same listener added again keeps its place. */
  doc.defaultView?.addEventListener('popstate', onTraversal, true);
  traversals.set(doc, traversal);

  return traversal;
}

/**
 * The `popstate` of a layer's own traversal stops here: a router that hears one
 * reads a navigation of the reader's to the current page, and drops the
 * navigation that is still loading.
 *
 * WebKit and Firefox call the capture listeners of a window first. Chromium
 * calls the listeners in the order they were added, so the page's window has
 * this one from the moment the module loads: an application creates its router
 * after its imports. It matters to Chrome 125 alone, which is supported and has
 * no `CloseWatcher`; no layer holds an entry where that exists.
 *
 * shortcut: Chrome 125 lets the event reach a router created before the first
 * import of a layer, as when a lazy route brings it; import a layer from the
 * application's entry if one does.
 */
function onTraversal(event: Event) {
  const view = event.currentTarget as Window;
  const traversal = traversals.get(view.document);
  if (traversal === undefined) return;

  if (traversal.own) event.stopImmediatePropagation();
  /* Two layers closed at once: the entry under the one left is a closed layer's too. */
  if (traversal.own && standsOnLeft(view.document)) stepBack(view.document);
  else traversal.end();
}

function reindex(state: DocumentStack) {
  for (const [index, layer] of state.layers.entries()) {
    layer.node.style.setProperty(LAYER_DEPTH_PROPERTY, String(index));
  }
}

/**
 * Everything outside the layer, made unreachable by the one attribute that
 * answers both halves of the question. Radix blocks the pointer and leaves the
 * page behind a modal in the accessibility tree, so a screen reader walks
 * straight through it.
 *
 * A node that stands over every layer keeps its reach. The attribute holds for
 * everything under it, so an element that holds such a node is not made inert:
 * what is beside the node in it is, and so is what arrives there later. What
 * arrives in the portal root is a layer or a part of one, and is left alone.
 *
 * No family writes `aria-modal` beside it: WebKit takes everything outside such
 * a node out of the accessibility tree, a node that stands over the layers too.
 */
function applyInert(state: DocumentStack, node: HTMLElement): Cover {
  const root = node.ownerDocument.documentElement;
  const written = new Set<Element>();
  const arrivals = new MutationObserver((records) => {
    for (const { addedNodes } of records)
      for (const added of addedNodes)
        if (added instanceof Element && !state.layers.some((layer) => added.contains(layer.node)))
          cover(added);
  });

  const cover = (element: Element) => {
    if (element.hasAttribute('inert') || standsOverLayers(element)) return;
    if (!holdsNodeOverLayers(element)) {
      element.setAttribute('inert', '');
      written.add(element);
      return;
    }

    if (!element.hasAttribute(PORTAL_ROOT_ATTRIBUTE))
      arrivals.observe(element, { childList: true });
    for (const child of element.children) cover(child);
  };

  let current: Element = node;
  while (current !== root && current.parentElement) {
    for (const sibling of current.parentElement.children) if (sibling !== current) cover(sibling);
    current = current.parentElement;
  }

  return {
    exempt(standing) {
      for (const element of [...written]) {
        /* A layer opened later inside the element has taken the attribute off already. */
        if (!element.contains(standing) || !element.hasAttribute('inert')) continue;

        written.delete(element);
        element.removeAttribute('inert');
        cover(element);
      }
    },
    release() {
      arrivals.disconnect();
      for (const element of written) element.removeAttribute('inert');
    },
  };
}

/**
 * Covers the page again for the layers that are left. A modal layer that opens
 * over another finds the page inert already and writes nothing on it, so what
 * the lower one wrote cannot simply go when it closes first.
 */
function coverAgain(state: DocumentStack) {
  for (const layer of state.layers) layer.cover?.release();

  for (const layer of state.layers) {
    openReach(layer.node);
    if (layer.cover !== null) layer.cover = applyInert(state, layer.node);
  }
}

/** An `inert` a modal under the layer wrote on its container does not hold it. */
function openReach(node: Element) {
  for (let current: Element | null = node; current; current = current.parentElement) {
    current.removeAttribute('inert');
  }
}

/**
 * Where the pointer went down for the press still in flight, or `null` when
 * none is. The stack already records it so that a layer deciding on the click
 * does not read a press that began inside it as a press outside; the same
 * question is asked by a control that loses focus mid-press.
 *
 * A press on a node that cannot hold focus takes focus off whatever had it, and
 * the `blur` that follows carries `relatedTarget: null` — so a control cannot
 * tell "the reader left" from "the reader pressed something of mine". This
 * answers it, and answers it from the record the stack was already keeping
 * rather than from a second document listener (CB11).
 *
 * Reads and never attaches: with no layer open there is no stack, and no press
 * is being tracked.
 */
export function pressOrigin(doc?: Document): EventTarget | null {
  const target = doc ?? (globalThis as { document?: Document }).document;
  if (!target) return null;
  return stacks.get(target)?.pressStart ?? null;
}

/**
 * One lock per document, counted, with the inline styles it found recorded at
 * the first lock and restored at the last. A counter without the recorded
 * originals leaves an `overflow: hidden` behind whenever two locks release out
 * of the order they were taken.
 */
export function createScrollLock(doc?: Document): ScrollLockHandle {
  const target = doc ?? (globalThis as { document?: Document }).document;
  if (!target?.body) return { release: () => {} };

  const body = target.body;
  let state = locks.get(target);

  if (!state) {
    const created: DocumentLock = {
      count: 0,
      overflow: body.style.overflow,
      padding: body.style.paddingInlineEnd,
    };
    state = created;
    locks.set(target, created);

    /**
     * The scrollbar is read after the layout the opening layer causes, and
     * written after the read: read in the commit that mounted the layer, it
     * forced that layout early. A document that reports no client width has
     * no scrollbar to take away, which is every server-rendered and every
     * headless one.
     */
    let gap = 0;
    let written = false;
    const cancel = afterLayout(
      target,
      () => {
        const view = target.defaultView;
        const client = target.documentElement.clientWidth;
        gap = view && client > 0 ? view.innerWidth - client : 0;
      },
      () => {
        written = true;
        created.pending = undefined;
        body.style.overflow = 'hidden';
        if (gap > 0) body.style.paddingInlineEnd = `${gap}px`;
      },
    );
    /* A headless document writes at once, before `afterLayout` returns. */
    if (!written) created.pending = cancel;
  }

  state.count += 1;
  let released = false;

  return {
    release() {
      if (released) return;
      released = true;
      const current = locks.get(target);
      if (!current) return;

      current.count -= 1;
      if (current.count > 0) return;

      locks.delete(target);
      /* Released before it was written: there is nothing to restore. */
      if (current.pending) return current.pending();
      body.style.overflow = current.overflow;
      body.style.paddingInlineEnd = current.padding;
      if (body.getAttribute('style') === '') body.removeAttribute('style');
    },
  };
}

/**
 * Asks a layer to close on Escape, on a press outside and, when stated, on
 * focus leaving it; only the topmost layer is asked.
 */
export function createDismissableLayer(
  node: HTMLElement,
  options: DismissableLayerOptions,
): DismissableLayerHandle {
  const doc = node.ownerDocument;
  const state = documentStack(doc);

  const layer: Layer = {
    node,
    content: options.content ?? node,
    options,
    /* The layer that was topmost when this one opened is its ancestor. */
    parent: state.layers.at(-1) ?? null,
    branches: new Set(options.branches ?? []),
    cover: null,
    releaseScroll: null,
    entry: null,
    watcher: null,
  };

  state.layers.push(layer);
  reindex(state);

  openReach(node);

  if (options.modal === true) layer.cover = applyInert(state, node);
  let destroyed = false;
  const Watcher = (globalThis as { CloseWatcher?: CloseWatcherConstructor }).CloseWatcher;
  if (options.back === true && Watcher !== undefined) watchClose(Watcher, layer);
  else if (options.back === true) {
    const pending = traversals.get(doc);
    if (pending === undefined) pushEntry(doc, layer);
    else
      void pending.landed.then(() => {
        if (!destroyed) pushEntry(doc, layer);
      });
  }
  if (options.scrollLock ?? options.modal === true) {
    const lock = createScrollLock(doc);
    layer.releaseScroll = lock.release;
  }

  return {
    get depth() {
      return state.layers.indexOf(layer);
    },
    get topmost() {
      return state.layers.at(-1) === layer;
    },
    addBranch(branch) {
      layer.branches.add(branch);
      return () => layer.branches.delete(branch);
    },
    dismiss(source) {
      if (destroyed) return;
      request(layer, 'programmatic', source);
    },
    raise() {
      if (destroyed) return;
      /**
       * A layer already on top of the stack may still sit under an `inert` a
       * newer layer wrote before this one was re-created, so the document half
       * runs either way; only the stack half needs a layer above.
       */
      if (state.layers.at(-1) !== layer) {
        const below = state.layers.at(-1) ?? null;
        /* No layer may end up its own ancestor: those that hung from this one hang from its parent. */
        for (const other of state.layers) {
          if (other.parent === layer) other.parent = layer.parent;
        }
        state.layers.splice(state.layers.indexOf(layer), 1);
        state.layers.push(layer);
        layer.parent = below;
        reindex(state);
      }

      node.parentElement?.append(node);
      openReach(node);
      if (options.modal === true) {
        layer.cover?.release();
        layer.cover = applyInert(state, node);
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;

      layer.cover?.release();
      layer.releaseScroll?.();
      layer.watcher?.destroy();
      layer.watcher = null;
      releaseEntry(doc, layer);
      node.style.removeProperty(LAYER_DEPTH_PROPERTY);
      if (node.getAttribute('style') === '') node.removeAttribute('style');

      const index = state.layers.indexOf(layer);
      if (index !== -1) state.layers.splice(index, 1);
      /* A layer that opened over this one keeps its own ancestry, minus this link. */
      for (const other of state.layers) {
        if (other.parent === layer) other.parent = layer.parent;
      }
      reindex(state);
      if (layer.cover !== null) coverAgain(state);

      if (state.layers.length === 0) state.detach();
    },
  };
}
