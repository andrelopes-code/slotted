import tabBarTokens from '@slotted/styles/tab-bar/tokens.json';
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

const TAB_BAR_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-tab-bar-background': 'The ground: the root’s in a band, the capsule’s when floating.',
  '--slotted-tab-bar-border-color': 'The hairline over the band, and the edge of the capsule.',
  '--slotted-tab-bar-color': 'The icon and the label of a destination at rest.',
  '--slotted-tab-bar-hover-color':
    'The icon and the label under the pointer, and of the open last item.',
  '--slotted-tab-bar-current-color': 'The icon and the label of the current destination.',
  '--slotted-tab-bar-current-background': 'The pill behind the icon of the current destination.',
  '--slotted-tab-bar-current-edge':
    'The hairline around that pill, for a theme whose grounds are all one color.',
  '--slotted-tab-bar-hover-background': 'The pill under the pointer.',
  '--slotted-tab-bar-active-background': 'The pill while the destination is pressed.',
  '--slotted-tab-bar-min-block-size':
    'The height of the bar, safe area apart. The content stays in the middle of it.',
  '--slotted-tab-bar-icon-size': 'The box of the icon. The pill and the bar grow with it.',
  '--slotted-tab-bar-gap': 'The distance between the pill and the label.',
  '--slotted-tab-bar-font-size': 'The size of the label.',
  '--slotted-tab-bar-font-weight': 'The weight of the label.',
  '--slotted-tab-bar-indicator-block-size': 'The height of the pill.',
  '--slotted-tab-bar-indicator-inline-size': 'The width of the pill, below 600 pixels.',
  '--slotted-tab-bar-indicator-radius': 'The corner of the pill.',
  '--slotted-tab-bar-dot-size': 'The size of a badge drawn as a dot.',
  '--slotted-tab-bar-inset': 'How far the capsule stands from the edges.',
  '--slotted-tab-bar-max-inline-size': 'The widest the capsule gets, below 600 pixels.',
  '--slotted-tab-bar-radius': 'The corner of the capsule.',
  '--slotted-tab-bar-shadow': 'The lift of the capsule over the content.',
  '--slotted-tab-bar-edge-color':
    'What the content dissolves into under the capsule: the ground of the page.',
  '--slotted-tab-bar-enter-duration': 'How long the bar takes to come back after a scroll up.',
  '--slotted-tab-bar-enter-easing': 'The curve of that way in.',
  '--slotted-tab-bar-exit-duration': 'How long the bar takes to leave after a scroll down.',
  '--slotted-tab-bar-exit-easing': 'The curve of that way out.',
};

export const ANGULAR_TAB_BAR_TOKENS = (tabBarTokens as readonly string[]).map((name) => ({
  name,
  purpose: TAB_BAR_TOKEN_PURPOSES[name] ?? 'A theme decision SlTabBar reads.',
}));

const imports: ReferenceImport = {
  source:
    "import {\n  SlTabBar,\n  SlTabBarIcon,\n  SlTabBarItem,\n  SlTabBarLabel,\n  SlTabBarLink,\n  SlTabBarList,\n} from '@slotted/angular/tab-bar';",
  selector: '[slTabBar]',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'nav',
    required: true,
    purpose:
      'The landmark, named by its aria-label or by the catalog. It holds at the bottom edge and paints the ground and the safe area under it. It carries data-ui="tab-bar", the size, the variant and the position.',
  },
  {
    part: 'list',
    element: 'ul',
    required: true,
    purpose:
      'The destinations, in equal columns; below a capsule it paints the ground instead of the root.',
  },
  {
    part: 'item',
    element: 'li',
    required: true,
    purpose: 'One destination.',
  },
  {
    part: 'link',
    element: 'a | button',
    required: true,
    purpose:
      'The whole column. A link with an address, or a button where the application routes in state. aria-current="page" marks the current one.',
  },
  {
    part: 'icon',
    element: 'span',
    required: true,
    purpose:
      'The mark, out of the accessibility tree, with the pill of the current destination behind it.',
  },
  {
    part: 'label',
    element: 'span',
    required: true,
    purpose: 'One or two words on one line, always visible.',
  },
  {
    part: 'badge',
    element: 'span',
    required: false,
    purpose: 'Holds a Badge on the shoulder of the icon, and at the end of the row in the sheet.',
  },
  {
    part: 'more',
    element: 'li',
    required: false,
    purpose:
      'The last item of a bar with more destinations than it shows. Its link is a button that opens a bottom sheet.',
  },
  {
    part: 'more-list',
    element: 'ul',
    required: false,
    purpose: 'The destinations of the sheet, one row each.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'basic',
    title: 'Four destinations',
    note: 'Scroll the list, then press another destination: the bar holds at the bottom edge and lands on its own place at the end.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-basic',
      language: 'angular',
      label: 'Four destinations',
      source:
        '<nav slTabBar aria-label="Northwind" [(value)]="section">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'more',
    title: 'More than fits',
    note: 'The last item opens the other destinations in a bottom sheet. Press Reports: the last item is drawn current while a destination of its own is.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-more',
      language: 'angular',
      label: 'More than fits',
      source:
        '<nav slTabBar aria-label="Northwind" [(value)]="section">\n  <ul slTabBarList>\n    <!-- four destinations -->\n    <li slTabBarMore>\n      <ul slTabBarMoreList>\n        <li slTabBarItem value="reports">\n          <a slTabBarLink href="/reports"><span slTabBarLabel>Reports</span></a>\n        </li>\n      </ul>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'badges',
    title: 'Counts and dots',
    note: 'A count grows away from the icon; a dot takes its corner. Neither moves the icon or the label when it arrives.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-badges',
      language: 'angular',
      label: 'Counts and dots',
      source:
        '<a slTabBarLink href="/messages">\n  <span slTabBarIcon><app-messages-icon /></span>\n  <span slTabBarLabel>Messages</span>\n  <span slTabBarBadge [count]="4"><span slVisuallyHidden>unread</span></span>\n</a>',
    }),
  },
  {
    id: 'keyboard',
    title: 'While the keyboard is open',
    note: 'On a phone, press the field: the bar leaves with the keyboard on screen and comes back once it closes.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-keyboard',
      language: 'angular',
      label: 'While the keyboard is open',
      source:
        '<app-report-form />\n<nav slTabBar aria-label="Driver" value="report">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'hide-on-scroll',
    title: 'Out of the way while reading',
    note: 'Scroll down and the bar leaves; scroll up and it is back. Focus moving into the bar brings it back too.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-hide-on-scroll',
      language: 'angular',
      label: 'Out of the way while reading',
      source:
        '<nav slTabBar aria-label="Northwind" hideOnScroll material value="orders">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'floating',
    title: 'A capsule clear of the edges',
    note: 'The content dissolves into the ground of the page under the capsule, and answers a press on both sides of it.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-floating',
      language: 'angular',
      label: 'A capsule clear of the edges',
      source:
        '<nav slTabBar aria-label="Northwind" material value="orders" variant="floating">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'sizes',
    title: 'Three sizes',
    note: '52, 60 and 68 pixels tall, with an icon of 18, 20 and 24.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-sizes',
      language: 'angular',
      label: 'Three sizes',
      source:
        '<nav slTabBar aria-label="Northwind" size="lg" value="orders">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'icons',
    title: 'A filled icon for the current destination',
    note: 'Two pieces of artwork in one icon: the outline at rest and the filled one while current.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-icons',
      language: 'angular',
      label: 'A filled icon for the current destination',
      source:
        '<span slTabBarIcon>\n  <span slIcon data-when="rest"><app-home-outline /></span>\n  <span slIcon data-when="current"><app-home-filled /></span>\n</span>',
    }),
  },
  {
    id: 'wide',
    title: 'From 600 pixels',
    note: 'The label stands beside the icon and the destinations gather in the middle: the bar of a tablet, or of a phone on its side.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-wide',
      language: 'angular',
      label: 'From 600 pixels',
      source:
        '<nav slTabBar aria-label="Northwind" position="static" value="orders">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'shell',
    title: 'In an application shell',
    note: 'Written as the last child of the shell, the bar takes its last row below 600 pixels and gives way to the side navigation above.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-shell',
      language: 'angular',
      label: 'In an application shell',
      source:
        '<div slAppShell>\n  <nav slAppShellNav><!-- the side navigation --></nav>\n  <main slAppShellMain><!-- the page --></main>\n  <nav slTabBar aria-label="Northwind" [(value)]="section">\n    <ul slTabBarList>\n      <li slTabBarItem value="orders">\n        <a slTabBarLink href="/orders">\n          <span slTabBarIcon><app-orders-icon /></span>\n          <span slTabBarLabel>Orders</span>\n        </a>\n      </li>\n    </ul>\n  </nav>\n</div>',
    }),
  },
  {
    id: 'routed',
    title: 'With a router',
    note: 'The router marks its own link, and the bar draws what it marks.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-routed',
      language: 'angular',
      label: 'With a router',
      source:
        '<li slTabBarItem>\n  <a slTabBarLink routerLink="/orders" routerLinkActive ariaCurrentWhenActive="page">\n    <span slTabBarIcon><app-orders-icon /></span>\n    <span slTabBarLabel>Orders</span>\n  </a>\n</li>',
    }),
  },
  {
    id: 'states',
    title: 'A destination that cannot be opened',
    note: 'A disabled destination refuses the press and stays reachable and read.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-states',
      language: 'angular',
      label: 'A destination that cannot be opened',
      source:
        '<li slTabBarItem disabled value="messages">\n  <a slTabBarLink href="/messages">\n    <span slTabBarIcon><app-offline-icon /></span>\n    <span slTabBarLabel>Messages</span>\n  </a>\n</li>',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'Colors, height, icon and pill are custom properties of the bar.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-custom',
      language: 'angular',
      label: 'The product’s own look',
      source:
        '<nav slTabBar aria-label="Northwind" class="brand-bar" value="orders">\n  <ul slTabBarList>\n    <li slTabBarItem value="orders">\n      <a slTabBarLink href="/orders">\n        <span slTabBarIcon><app-orders-icon /></span>\n        <span slTabBarLabel>Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'Size, variant and position from the defaults; the bar states none of them.',
    snippet: defineSnippet({
      id: 'tab-bar-angular-defaults',
      language: 'ts',
      label: 'Set once for the application',
      source:
        "bootstrapApplication(App, {\n  providers: [provideTabBarDefaults({ size: 'lg', variant: 'floating' })],\n});",
    }),
  },
];

const events: EventRow[] = [
  {
    name: 'valueChange',
    payload: 'string | null',
    when: 'The write-back half of [(value)], once the current destination has moved.',
  },
  {
    name: 'valueChangeRequest',
    payload: 'ChangeRequest<string | null>',
    when: 'Before the current destination moves, with the reason: pointer, keyboard or programmatic. cancel() refuses the move.',
  },
  {
    name: 'openChange',
    payload: 'boolean',
    when: 'The write-back half of [(open)] on slTabBarMore, once the sheet opens or closes.',
  },
  {
    name: 'openChangeRequest',
    payload: 'ChangeRequest<boolean>',
    when: 'Before the sheet of slTabBarMore opens or closes, with the reason: pointer, keyboard, select, dismiss, escape, outsidePress, back or programmatic. cancel() refuses the move.',
  },
];

export const ANGULAR_TAB_BAR_DOCS = {
  tabBar: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'value',
        'model<string | null>',
        'null',
        'slTabBar',
        'The current destination, two-way with [(value)]. A destination that states current itself, or an aria-current a router wrote on its link, wins over it.',
      ],
      [
        'position',
        "'sticky' | 'fixed' | 'static'",
        'sticky',
        'slTabBar',
        'sticky is the last element of what scrolls and needs no padding under the content. fixed holds at the bottom of the viewport wherever it is written. static is a row of the application’s own layout.',
      ],
      [
        'variant',
        "'band' | 'floating'",
        'band',
        'slTabBar',
        'band runs from edge to edge; floating is a capsule clear of the edges.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'slTabBar',
        'The height of the bar, 52, 60 or 68 pixels, with the icon and the label that go with it.',
      ],
      [
        'material',
        'boolean',
        'false',
        'slTabBar',
        'The ground lets the content through, blurred, as it passes under the bar. It is opaque when the reader asks for reduced transparency.',
      ],
      [
        'hideOnScroll',
        'boolean',
        'false',
        'slTabBar',
        'The bar leaves after 16 pixels of scroll down and is back after 16 up, at the end of the content, on focus and on a new destination. Ignored when static.',
      ],
      [
        'aria-label',
        'string',
        'the catalog’s',
        'slTabBar',
        'The name of the landmark. Written or bound, it wins over messages.navigation.',
      ],
      [
        'messages',
        'PartialMessages<TabBarMessages>',
        '—',
        'slTabBar',
        'Words laid over the catalog: the landmark’s name (navigation) and the last item with its sheet (more).',
      ],
      [
        'value',
        'string',
        '—',
        'slTabBarItem',
        'What the bar’s value names this destination by. A destination the router marks needs none.',
      ],
      [
        'current',
        'boolean',
        '—',
        'slTabBarItem',
        'Whether this is the current destination, over the bar’s value.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slTabBarItem',
        'Refuses the press, the router’s included, and keeps the destination focusable and read. Opening it to say why it is empty serves the reader better.',
      ],
      [
        'open',
        'model<boolean>',
        'false',
        'slTabBarMore',
        'Whether the sheet is open, two-way with [(open)].',
      ],
      [
        'panelClass',
        'string',
        '—',
        'slTabBarMore',
        'Classes of the sheet. The sheet stands outside the bar, so a variable written on the bar does not reach it.',
      ],
      [
        'count',
        'number',
        '—',
        'slTabBarBadge',
        'The number drawn. Above max it reads the ceiling and a +.',
      ],
      [
        'max',
        'number | false',
        'the badge defaults’',
        'slTabBarBadge',
        'The largest count written in full; false removes the ceiling.',
      ],
      [
        'shape',
        "'pill' | 'square' | 'dot'",
        'the badge defaults’',
        'slTabBarBadge',
        'dot draws no value: its words are read and not seen.',
      ],
      [
        'tone, variant, size, live, locale, showZero',
        'the inputs of slBadge',
        'danger, solid, sm',
        'slTabBarBadge',
        'Handed to the badge as they are.',
      ],
    ]),
    events,
    composition: apiRows([
      [
        'slTabBarList',
        'ul',
        '—',
        'slTabBar',
        'The list of the bar, the application’s own element.',
      ],
      [
        'slTabBarLink',
        'a | button',
        '—',
        'slTabBarItem',
        'The application’s own link. routerLink and routerLinkActive stand on it, with ariaCurrentWhenActive="page".',
      ],
      [
        'slTabBarIcon',
        'span',
        'three dots',
        'slTabBarMore',
        'Written directly in the last item, the artwork that replaces the three dots.',
      ],
      [
        'slTabBarBadge',
        'span',
        '—',
        'slTabBarMore',
        'Written directly in the last item, what waits behind it.',
      ],
      [
        'slTabBarMoreList',
        'ul',
        '—',
        'slTabBarMore',
        'The list of the sheet, with its destinations as slTabBarItem.',
      ],
      [
        'provideTabBarDefaults',
        '(defaults) => Provider',
        '—',
        'the application',
        'Size, variant, position, material and hideOnScroll for every bar under it.',
      ],
      [
        'data-when',
        "'rest' | 'current'",
        '—',
        'a child of slTabBarIcon',
        'Draws that artwork in one state only.',
      ],
      [
        '--slotted-tab-bar-block-size',
        'length',
        '—',
        'the scroller',
        'The height the bar covers, published while it covers anything. A floating button or a toast stands above the bar by reading it.',
      ],
    ]),
    accessibility: [
      'The bar is a navigation landmark with a list of links. It is no tablist: a tab controls a panel of the same page, and a destination is a page with an address.',
      'aria-label names the landmark; without one it is named by the catalog. An application with a second navigation names both.',
      'The current destination carries aria-current="page", written by the bar or by the router.',
      'Every destination is in the tab sequence, and no arrow key moves between them.',
      'The label is always visible. The icon is hidden from assistive technology, and a badge is read after the label, with its unit as slVisuallyHidden content.',
      'Each target is as wide as its column. It is at least 51 pixels tall in a bar below 600 pixels, and at least 36 in a wider one.',
      'What the browser scrolls into view stops above the bar, so focus never lands under it.',
      'A bar that had left comes back when focus moves into it, and a focus the reader sees holds it.',
      'The last item is a button with aria-haspopup="dialog". Its sheet takes focus, and gives it back on Escape.',
      'The motion follows the theme, which shortens it to an instant under reduced motion.',
    ],
    snippets: [
      defineSnippet({
        id: 'tab-bar-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<nav data-ui="tab-bar" data-part="root" aria-label="Northwind">\n  <ul data-part="list">\n    <li data-part="item">\n      <a data-part="link" href="/orders" aria-current="page">\n        <span data-part="icon" aria-hidden="true"></span>\n        <span data-part="label">Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>',
      }),
      defineSnippet({
        id: 'tab-bar-theming',
        language: 'css',
        label: 'The product’s own look, in one class',
        source:
          '.brand-bar {\n  --slotted-tab-bar-background: var(--slotted-surface-inverse);\n  --slotted-tab-bar-color: var(--slotted-text-inverse);\n  --slotted-tab-bar-current-color: var(--slotted-text-inverse);\n  --slotted-tab-bar-icon-size: 24px;\n  --slotted-tab-bar-min-block-size: 76px;\n}',
      }),
      defineSnippet({
        id: 'tab-bar-above',
        language: 'css',
        label: 'Standing something of your own above the bar',
        source:
          '.player {\n  position: fixed;\n  inset-block-end: calc(var(--slotted-tab-bar-block-size, 0px) + var(--slotted-space-6));\n  inset-inline-end: var(--slotted-space-6);\n}',
      }),
    ],
  },
} as const;
