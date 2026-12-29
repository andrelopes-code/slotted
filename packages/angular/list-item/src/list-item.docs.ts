import listItemTokens from '@slotted/styles/list-item/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const ANGULAR_LIST_ITEM_TOKENS = listItemTokens.map((name) => ({
  name,
  purpose: 'Theme-owned List Item decision',
}));

const events: EventRow[] = [
  {
    name: 'openChange',
    payload: 'boolean',
    when: 'The write-back half of [(open)] on slListItemSwipe, once the strip has opened or closed.',
  },
  {
    name: 'openChangeRequest',
    payload: 'ListItemSwipeRequest',
    when: 'Before the strip opens or closes, with the reason: swipe, select, outsidePress, escape, scroll, resize or programmatic. cancel() refuses the move, and the row goes back.',
  },
];

const imports: ReferenceImport = {
  source:
    "import { SlListItem, SlListItemActions, SlListItemBody, SlListItemContent, SlListItemDescription, SlListItemEnd, SlListItemLabel, SlListItemMeta, SlListItemSelect, SlListItemStart, SlListItemSwipe, SlListItemSwipeAction } from '@slotted/angular/list-item';",
  selector:
    'li[slListItem], [slListItemContent], [slListItemStart], [slListItemBody], [slListItemLabel], [slListItemDescription], [slListItemEnd], [slListItemActions], [slListItemSelect], div[slListItemSwipe], button[slListItemSwipeAction]',
  exportAs:
    'slListItem, slListItemContent, slListItemStart, slListItemBody, slListItemLabel, slListItemDescription, slListItemEnd, slListItemActions, slListItemSelect, slListItemSwipe, slListItemSwipeAction',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'li, or the element render returns',
    required: true,
    purpose:
      'The row. Carries data-ui="list-item", every axis, data-selected, data-current, data-disabled, data-loading and aria-current. It is its own container, so the row reflows on its own inline size rather than the viewport.',
  },
  {
    part: 'marker',
    parent: 'root',
    element: 'span',
    required: false,
    purpose:
      'The bullet, rendered only when marker is bullet: the dot Glyph in the marker column, before content and hidden from assistive technology. A numbered marker is a counter the stylesheet writes, because it is text.',
  },
  {
    part: 'select',
    parent: 'root',
    element: 'div',
    required: false,
    purpose:
      "A leading control, a sibling before the box: the checkbox of a row whose box is a link or a button, which may not hold interactive content. It takes the leading column's chooser square on the title's first line.",
  },
  {
    part: 'content',
    parent: 'root',
    element: 'div, button or a',
    required: true,
    purpose:
      'The box that is read, hovered, focused and — for two of the three — activated. Three elements rather than an as prop, because the three are three different accessibility trees.',
  },
  {
    part: 'start',
    parent: 'content',
    element: 'div',
    required: false,
    purpose:
      'The leading column: an icon, an avatar, a Checkbox. It is the slot and not the control, and the chooser here is also what announces a selection the row only paints.',
  },
  {
    part: 'body',
    parent: 'content',
    element: 'div',
    required: false,
    purpose:
      'The text column, and the one box in the row that may shrink — which is what lets an unbroken token break instead of pushing the metadata out of the row.',
  },
  {
    part: 'label',
    parent: 'body',
    element: 'div',
    required: false,
    purpose:
      'The title. It clips under truncate, isolates its own direction so another script does not reorder the row, and breaks a single unbroken token.',
  },
  {
    part: 'description',
    parent: 'body',
    element: 'div',
    required: false,
    purpose: 'The lines under the title. They clip with it, never instead of it.',
  },
  {
    part: 'end',
    parent: 'content',
    element: 'div',
    required: false,
    purpose:
      'Trailing metadata that is part of what the row says — a timestamp, a count, a Badge. Below 22rem it leaves the inline axis and sits under the title.',
  },
  {
    part: 'meta',
    parent: 'content',
    element: 'div',
    required: false,
    purpose:
      'The second line of the row, under the label and the end together, so a status sentence beside an amount keeps one line on a narrow screen. It is a direct child of the box, beside body and end.',
  },
  {
    part: 'actions',
    parent: 'root',
    element: 'div',
    required: false,
    purpose:
      'Independent targets, and a sibling of the box rather than its child: interactive content may not nest inside an a or a button. A step of space stands above and below the control, so a row of one line is taller than its text where a control needs it. Under actionsColumn="reserve" on the list, a row without actions ends in an empty, aria-hidden actions part with data-reserved, as wide as a default control and the end inset; --slotted-list-item-actions-inline-size, when set, is the width of every actions part.',
  },
  {
    part: 'swipe',
    parent: 'root',
    element: 'div',
    required: false,
    purpose:
      'The actions a finger pulls out from one edge, one strip per side, after the other parts. Carries data-side. A closed strip is inert: nothing in it takes focus or is read.',
  },
  {
    part: 'swipe-action',
    parent: 'swipe',
    element: 'button',
    required: false,
    purpose:
      'One action of the strip: an icon, a word, or both. (click) is its one handler, for a press and for a full swipe. Carries data-tone, and data-removes when it takes the row out of its list.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One row with every input on it, driven by the controls below the canvas. Tab lands on the box and then on the control beside it; the row binds no key of its own.',
    snippet: defineSnippet({
      id: 'list-item-angular-playground',
      language: 'angular',
      label: 'A row, and the box inside it',
      source: `<li slListItem>
  <a slListItemContent href="/photos">
    <span slListItemBody><span slListItemLabel>Photos</span></span>
    <span slListItemEnd>Yesterday</span>
  </a>
</li>`,
    }),
  },
  {
    id: 'content-elements',
    title: 'One directive, three trees',
    note: 'The directive goes on the element the page wrote, so the router link, the form ownership and the modified click a browser gives an anchor all stay the page\u2019s own.',
    snippet: defineSnippet({
      id: 'list-item-angular-content-elements',
      language: 'angular',
      label: 'The three the row chooses between',
      source: `<div slListItemContent></div>
<button slListItemContent type="button"></button>
<a slListItemContent [routerLink]="['/photos']"></a>`,
    }),
  },
  {
    id: 'anatomy',
    title: 'Every part, and a row with almost none',
    note: 'Every part but the box is optional, and an absent one leaves no column behind: each gap is a margin on the part rather than a track on the grid. slListItemEnd takes metadata, inside the box; slListItemActions takes controls, beside it.',
    snippet: defineSnippet({
      id: 'list-item-angular-anatomy-scene',
      language: 'angular',
      label: 'Leading visual, title, lines, metadata, targets',
      source: `<li slListItem>
  <div slListItemContent>
    <span slListItemStart></span>
    <span slListItemBody>
      <span slListItemLabel>Photos</span>
      <span slListItemDescription>128 files</span>
    </span>
    <span slListItemEnd>Yesterday</span>
  </div>
  <span slListItemActions>
    <button slButton size="sm" variant="ghost" (click)="rename()">Rename</button>
    <button slButton size="sm" variant="ghost" (click)="remove()">Remove</button>
  </span>
</li>`,
    }),
  },
  {
    id: 'alignment',
    title: 'Where the leading visual sits',
    note: 'center is right while the block is one line and wrong as soon as it is three. start returns the mark and the metadata to the title\u2019s own line, so a row of three lines reads from one corner.',
    snippet: defineSnippet({
      id: 'list-item-angular-alignment',
      language: 'angular',
      label: 'Two answers for a row of more than one line',
      source: `<li slListItem align="center"></li>
<li slListItem align="start"></li>`,
    }),
  },
  {
    id: 'tone',
    title: 'Six tones',
    note: 'A tone moves the ink, the wash under the pointer and the ground of a selected row. It never fills a resting row.',
    snippet: defineSnippet({
      id: 'list-item-angular-tone',
      language: 'angular',
      label: 'A destructive row',
      source: `<li slListItem tone="danger">
  <button slListItemContent type="button" (click)="destroy()">Delete the workspace</button>
</li>`,
    }),
  },
  {
    id: 'states',
    title: 'Every state the row paints',
    note: 'Selection is the accent ground, the accent ink and a one-pixel edge together, because every tone surface is white in the high-contrast scheme. Current is the neutral ground with its own edge, so a row can be both at once and the selection is what shows without either of them being lost.',
    snippet: defineSnippet({
      id: 'list-item-angular-states',
      language: 'angular',
      label: 'The four the page states',
      source: `<li slListItem selected></li>
<li slListItem current="page"></li>
<li slListItem loading></li>
<li slListItem disabled></li>`,
    }),
  },
  {
    id: 'actions',
    title: 'Independent targets',
    note: 'The two targets are siblings, so the hit area of the row stops before the button. A disabled row refuses its own box and nothing else: the control beside it is the page\u2019s own to disable.',
    snippet: defineSnippet({
      id: 'list-item-angular-actions-scene',
      language: 'angular',
      label: 'A row that navigates and also deletes',
      source: `<li slListItem>
  <a slListItemContent [routerLink]="folder.route">{{ folder.name }}</a>
  <span slListItemActions>
    <button slButton variant="ghost" (click)="remove(folder)">Remove</button>
  </span>
</li>`,
    }),
  },
  {
    id: 'reflow',
    title: 'The row answers its own width',
    note: 'Below 22rem the metadata sits under the title and the independent targets take a line of their own, because a target never shrinks and the box beside it would shrink instead. The container is the row and not the set.',
    snippet: defineSnippet({
      id: 'list-item-reflow-container',
      language: 'css',
      label: 'The one literal the syntax forces',
      source: `@container slotted-list-item (max-inline-size: 22rem) {
  /* the metadata moves under the title */
}`,
    }),
  },
  {
    id: 'content',
    title: 'Content the row did not choose',
    note: 'An unbroken token breaks inside the row; a translated title gives way and the timestamp does not; a title in another script keeps its own direction and leaves the row around it alone.',
    snippet: defineSnippet({
      id: 'list-item-angular-content-scene',
      language: 'angular',
      label: 'A title the row cannot grow for',
      source: `<li slListItem truncate>
  <div slListItemContent>
    <span slListItemBody>
      <span slListItemLabel>{{ message.subject }}</span>
    </span>
  </div>
</li>`,
    }),
  },
  {
    id: 'composition',
    title: 'The families beside it',
    note: 'slCheckbox announces the selection the row paints, slBadge carries the count, slButton is the independent target. The row draws none of the three. A row whose box is a link takes its checkbox in slListItemSelect, before the link, because an anchor may not hold a checkbox.',
    snippet: defineSnippet({
      id: 'list-item-angular-composition-scene',
      language: 'angular',
      label: 'A row of an inbox',
      source: `<li slListItem selected>
  <div slListItemContent>
    <span slListItemStart>
      <span slCheckbox [checked]="true" aria-label="Select"></span>
    </span>
    <span slListItemBody>
      <span slListItemLabel>Quarterly report</span>
    </span>
    <span slListItemEnd><span slBadge tone="accent">3</span></span>
  </div>
</li>
<li slListItem selected>
  <div slListItemSelect>
    <span slCheckbox [checked]="true" aria-label="Select"></span>
  </div>
  <a slListItemContent href="/reports/annual">
    <span slListItemBody>
      <span slListItemLabel>Annual report</span>
    </span>
  </a>
</li>`,
    }),
  },
  {
    id: 'keyboard',
    title: 'What the platform already does',
    note: 'The row binds no key. A disabled button leaves the tab sequence, while a disabled link stays in it and refuses the activation — which is what keeps its description reachable to a reader.',
    snippet: defineSnippet({
      id: 'list-item-angular-keyboard',
      language: 'angular',
      label: 'A destination that is unavailable, and still reachable',
      source: `<li slListItem disabled>
  <a slListItemContent href="/exports">
    <span slListItemBody>
      <span slListItemLabel>Exports</span>
      <span slListItemDescription>Unavailable while the index rebuilds</span>
    </span>
  </a>
</li>`,
    }),
  },
  {
    id: 'swipe',
    title: 'Actions under the row',
    note: 'Pull a row to either side with a finger or a pen. Past half of the strip a release opens it; a press on the row, a press outside, a scroll and Escape close it. The menu of the row holds the same actions for a mouse, a keyboard and a screen reader.',
    snippet: defineSnippet({
      id: 'list-item-angular-swipe',
      language: 'angular',
      label: 'One strip per side',
      source: `<li slListItem>
  <button slListItemContent type="button" (click)="open()">{{ message.subject }}</button>
  <div slListItemActions><app-message-menu /></div>
  <div slListItemSwipe side="start">
    <button slListItemSwipeAction tone="accent" (click)="markRead()">Read</button>
  </div>
  <div slListItemSwipe side="end">
    <button slListItemSwipeAction removes tone="danger" (click)="remove()">Delete</button>
  </div>
</li>`,
    }),
  },
  {
    id: 'swipe-full',
    title: 'A full swipe',
    note: 'With fullSwipe, a swipe past 60% of the row runs the outermost action, which covers the others and darkens there. Coming back before the release cancels it, and a fast flick opens the strip without running anything.',
    snippet: defineSnippet({
      id: 'list-item-angular-swipe-full',
      language: 'angular',
      label: 'A swipe across the row answers',
      source: `<div slListItemSwipe fullSwipe side="start">
  <button slListItemSwipeAction removes tone="success" (click)="approve()">Approve</button>
</div>`,
    }),
  },
  {
    id: 'swipe-open',
    title: 'Opened by the application',
    note: 'The state may belong to the page, so a first visit can show where the actions are. Every change states its reason, and a refused one takes the row back.',
    snippet: defineSnippet({
      id: 'list-item-angular-swipe-open',
      language: 'angular',
      label: 'The state and its reason',
      source: `<div slListItemSwipe [(open)]="opened" (openChangeRequest)="track($event.reason)"></div>`,
    }),
  },
  {
    id: 'swipe-cards',
    title: 'Rows with a frame of their own',
    note: 'In a separated list the actions keep the corners and the edge of the card they come from under.',
    snippet: defineSnippet({
      id: 'list-item-angular-swipe-cards',
      language: 'angular',
      label: 'A card with a strip',
      source: `<ul slList variant="separated">
  <li slListItem>
    <div slListItemContent>{{ stop.customer }}</div>
    <div slListItemActions><app-stop-menu /></div>
    <div slListItemSwipe>
      <button slListItemSwipeAction tone="success" (click)="deliver()">Delivered</button>
    </div>
  </li>
</ul>`,
    }),
  },
  {
    id: 'swipe-states',
    title: 'Rows and actions that refuse',
    note: 'A disabled or loading row does not answer a swipe. A disabled action keeps its place in the strip and refuses its press.',
    snippet: defineSnippet({
      id: 'list-item-angular-swipe-states',
      language: 'angular',
      label: 'One action that refuses',
      source: `<div slListItemSwipe>
  <button slListItemSwipeAction (click)="copy()">Copy</button>
  <button slListItemSwipeAction tone="danger" [disabled]="report.shared" (click)="remove()">
    Delete
  </button>
</div>`,
    }),
  },
  {
    id: 'swipe-custom',
    title: 'A look of your own',
    note: 'The size of an action, its icon, its air, its colors, the duration and the easing are custom properties, on the list or on one action.',
    snippet: defineSnippet({
      id: 'list-item-swipe-custom',
      language: 'css',
      label: 'Narrow actions and a quicker release',
      source: `.lanes {
  --slotted-list-item-swipe-action-inline-size: 4rem;
  --slotted-list-item-swipe-action-icon-size: 1.5rem;
  --slotted-list-item-swipe-duration: 320ms;
  --slotted-list-item-swipe-easing: var(--slotted-easing-emphasized);
}`,
    }),
  },
];

export const ANGULAR_LIST_ITEM_DOCS = {
  listItem: {
    imports,
    anatomy,
    events,
    scenes,
    api: apiRows([
      [
        'tone',
        "'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'",
        'secondary',
        'slListItem',
        'The ink of the row, the wash under the pointer and the ground of a selected row. In a row with an end or a meta line, the tone paints those two and the label keeps the text color. It never fills a resting row.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'slListItem',
        'The room the row gets. Falls back to the list, then the injected default.',
      ],
      [
        'align',
        "'center' | 'start'",
        'center',
        'slListItem',
        'Where the leading visual and the metadata sit against a row of more than one line.',
      ],
      [
        'endPlacement',
        "'auto' | 'beside'",
        'auto',
        'slListItem',
        'Where the end goes in a row narrower than 22rem: under the title, or on its line for a figure that belongs beside its name.',
      ],
      [
        'inset',
        'boolean',
        'false',
        'slListItem',
        'Takes the inline padding of the row away. Falls back to the list, then the injected default.',
      ],
      [
        'truncate',
        'boolean',
        'false',
        'slListItem',
        'Clips the title and the lines under it to one line each, and keeps the body 10rem wide (--slotted-list-item-body-min-inline-size) before the end and the actions, so the row has one height per size. The whole string stays in the document.',
      ],
      [
        'selected',
        'boolean',
        'false',
        'slListItem',
        'Mirrors a selection the page\u2019s owns. The slCheckbox in slListItemStart is what announces it.',
      ],
      [
        'current',
        "boolean | 'page' | 'step' | 'location' | 'date' | 'time'",
        'false',
        'slListItem',
        'The row the reader is on, written as aria-current — the one state of this shape a listitem may announce.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slListItem, button[slListItemContent]',
        'The row dims and refuses the activation. The attribute goes on the box, never on the li. On the button, it refuses the press and leaves the row as it is.',
      ],
      [
        'loading',
        'boolean',
        'false',
        'slListItem',
        'aria-busy on the box and the activation withdrawn. The width and the accessible name are kept.',
      ],
      [
        'variant',
        "'plain' | 'ruled' | 'framed' | 'separated'",
        '—',
        'slListItem',
        'How the rows are told apart. Falls back to the list, then to plain.',
      ],
      [
        'marker',
        "'none' | 'bullet' | 'number'",
        '—',
        'slListItem',
        'What is painted in the marker column. Falls back to the list, then to none.',
      ],
      [
        'side',
        "'start' | 'end'",
        'end',
        'slListItemSwipe',
        'The edge the actions come from. A row takes one strip per side, and both mirror in a right-to-left page.',
      ],
      [
        'fullSwipe',
        'boolean',
        'false',
        'slListItemSwipe',
        'A swipe past 60% of the row runs the outermost action. A fast flick opens the strip and runs nothing.',
      ],
      [
        'open',
        'model<boolean>',
        'false',
        'slListItemSwipe',
        'Whether the strip is open. Two-way, so a template may bind it with [(open)].',
      ],
      [
        'tone',
        "'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'",
        'secondary',
        'slListItemSwipeAction',
        'The color of the action.',
      ],
      [
        'removes',
        'boolean',
        'false',
        'slListItemSwipeAction',
        'For an action that takes the row out of its list: the row leaves and its height closes before (click) is called, so the rows below never jump.',
      ],
      [
        'position / setSize',
        'number',
        '—',
        'slListItem',
        'aria-posinset and aria-setsize, written only when the page knows them.',
      ],
      [
        'href / routerLink',
        'string | unknown[]',
        '—',
        'the element',
        'Not an input: slListItemContent goes on the anchor the page wrote, so the router link stays the page\u2019s own.',
      ],
      [
        'exportAs',
        'slListItem | slListItemContent | slListItemStart | slListItemBody | slListItemLabel | slListItemDescription | slListItemEnd | slListItemActions | slListItemSwipe | slListItemSwipeAction',
        '—',
        'every directive',
        'Reaches the instance from a template.',
      ],
      [
        'provideListItemDefaults',
        '{ tone, size, align, endPlacement, inset, truncate }',
        '—',
        'an injector',
        'Sets the six once for every row under it; an explicit input still wins.',
      ],
    ]),
    accessibility: [
      'The row is an li, and ARIA 1.2 defines what a listitem may carry: aria-level, aria-posinset and aria-setsize are supported, aria-current and aria-busy are inherited, and aria-disabled, aria-invalid, aria-errormessage and aria-haspopup are deprecated on the role.',
      'disabled is therefore painted from data-disabled on the row while the attribute that means it goes on the box, and slListItemContent reads the element it is on to choose which: the native disabled on a button, aria-disabled on an anchor.',
      'A disabled link keeps its destination. aria-disabled means perceivable but not operable and leaves the element focusable, so a reader can still reach the row and hear the description that says why it is unavailable.',
      'The refusal is a capture listener on the row rather than a host listener on the box. A directive host listener and a click the page wrote sit on the same target and run in registration order, and the page\u2019s own was registered first — a refusal on the box arrived after the handler it was meant to stop. A capture listener on an ancestor always runs first, and it refuses only what is inside the box.',
      'selected is painted and never announced, because aria-selected is not valid on a listitem. The slCheckbox the page composes into slListItemStart is what carries the state for assistive technology.',
      'current is announced, with aria-current and the token the page states. An aria-current the page wrote itself is kept, static or bound.',
      'position and setSize are written only when the page states them. ARIA 1.2 says both are unnecessary while every row is in the document and necessary the moment only part of the set is.',
      'slListItemActions is a sibling of the box and never its child, because interactive content may not nest inside an a or a button. A control inside it is the page\u2019s own to disable: a disabled row refuses its own box and nothing else.',
      'The row binds no key. Enter on a link, Enter and Space on a button, and the modified click a browser gives an anchor are the platform\u2019s own behavior.',
      'The focus ring is drawn inside the row rather than around it, because a row runs the full width of its set: an outward ring on the first row of a framed list is drawn under the frame.',
      'Selection is said with a fill and an edge together, because every tone surface is the page\u2019s own white in the high-contrast scheme.',
      'The title isolates its own direction and breaks a single unbroken token rather than pushing the metadata out of the row.',
      'A swipe is a shortcut and never the only way: WCAG 2.2 asks for a way without a drag, so the row offers the same actions in slListItemActions, in a menu for example. In development a row with a swipe and no slListItemActions says so once in the console.',
      'A closed strip is inert, so its buttons are outside the tab sequence and are not read. An open one holds native buttons, and Escape closes it.',
      'A mouse does not swipe: a drag over a row selects its text, and the menu is one press away.',
    ],
    snippets: [
      defineSnippet({
        id: 'list-item-angular-anatomy',
        language: 'angular',
        label: 'The row, and the box inside it',
        source:
          '<li slListItem>\n  <div slListItemContent>\n    <span slListItemStart><span slIcon [icon]="folder"></span></span>\n    <span slListItemBody>\n      <span slListItemLabel>Photos</span>\n      <span slListItemDescription>128 files · 2.4 GB</span>\n    </span>\n    <span slListItemEnd>Yesterday</span>\n  </div>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-elements',
        language: 'angular',
        label: 'One directive, on the element the page means',
        source:
          '<li slListItem><div slListItemContent>A row that is read</div></li>\n<li slListItem>\n  <button slListItemContent type="button" (click)="publish()">A row that is one command</button>\n</li>\n<li slListItem>\n  <a slListItemContent [routerLink]="[\'/photos\']">A row that is one destination</a>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-actions',
        language: 'angular',
        label: 'A row that navigates and also deletes',
        source:
          '<li slListItem>\n  <a slListItemContent [routerLink]="folder.route">\n    <span slListItemBody\n      ><span slListItemLabel>{{ folder.name }}</span></span\n    >\n  </a>\n  <span slListItemActions>\n    <button slButton variant="ghost" size="sm" (click)="remove(folder)">Remove</button>\n  </span>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-selection',
        language: 'angular',
        label: 'The row paints the selection; slCheckbox announces it',
        source:
          '<li slListItem [selected]="picked().has(message.id)">\n  <div slListItemContent>\n    <span slListItemStart>\n      <span\n        slCheckbox\n        [checked]="picked().has(message.id)"\n        (checkedChange)="toggle(message.id)"\n      ></span>\n    </span>\n    <span slListItemBody\n      ><span slListItemLabel>{{ message.subject }}</span></span\n    >\n  </div>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-current',
        language: 'angular',
        label: 'The row the reader is on',
        source:
          '<li slListItem [current]="section.route === here() ? \'page\' : false">\n  <a slListItemContent [routerLink]="section.route">\n    <span slListItemBody\n      ><span slListItemLabel>{{ section.name }}</span></span\n    >\n  </a>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-loading',
        language: 'angular',
        label: 'A command that cannot be run twice',
        source:
          '<li slListItem [loading]="publishing()">\n  <button slListItemContent type="button" (click)="publish()">\n    <span slListItemBody><span slListItemLabel>Publish the changes</span></span>\n  </button>\n</li>',
      }),
      defineSnippet({
        id: 'list-item-angular-defaults',
        language: 'ts',
        label: 'One decision for every row in the application',
        source:
          "bootstrapApplication(App, {\n  providers: [provideListItemDefaults({ align: 'start', truncate: true })],\n});",
      }),
    ],
  },
} as const;
