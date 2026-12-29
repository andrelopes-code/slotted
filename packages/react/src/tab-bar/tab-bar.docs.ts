import tabBarTokens from '@slotted/styles/tab-bar/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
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

export const REACT_TAB_BAR_TOKENS = (tabBarTokens as readonly string[]).map((name) => ({
  name,
  purpose: TAB_BAR_TOKEN_PURPOSES[name] ?? 'A theme decision TabBar reads.',
}));

const imports: ReferenceImport = {
  source: "import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';",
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
      id: 'tab-bar-react-basic',
      language: 'tsx',
      label: 'Four destinations',
      source:
        '<TabBar aria-label="Northwind" value={section} onValueChange={setSection}>\n  <TabBarItem href="/orders" value="orders">\n    <TabBarIcon>\n      <OrdersIcon />\n    </TabBarIcon>\n    <TabBarLabel>Orders</TabBarLabel>\n  </TabBarItem>\n</TabBar>;',
    }),
  },
  {
    id: 'more',
    title: 'More than fits',
    note: 'The last item opens the other destinations in a bottom sheet. Press Reports: the last item is drawn current while a destination of its own is.',
    snippet: defineSnippet({
      id: 'tab-bar-react-more',
      language: 'tsx',
      label: 'More than fits',
      source:
        '<TabBar aria-label="Northwind" value={section} onValueChange={setSection}>\n  {destinations.slice(0, 4).map(toItem)}\n  <TabBarMore>{destinations.slice(4).map(toItem)}</TabBarMore>\n</TabBar>;',
    }),
  },
  {
    id: 'badges',
    title: 'Counts and dots',
    note: 'A count grows away from the icon; a dot takes its corner. Neither moves the icon or the label when it arrives.',
    snippet: defineSnippet({
      id: 'tab-bar-react-badges',
      language: 'tsx',
      label: 'Counts and dots',
      source:
        '<TabBarItem href="/messages" value="messages">\n  <TabBarIcon>\n    <MessagesIcon />\n  </TabBarIcon>\n  <TabBarLabel>Messages</TabBarLabel>\n  <TabBarBadge count={4}>\n    <VisuallyHidden>unread</VisuallyHidden>\n  </TabBarBadge>\n</TabBarItem>;',
    }),
  },
  {
    id: 'keyboard',
    title: 'While the keyboard is open',
    note: 'On a phone, press the field: the bar leaves with the keyboard on screen and comes back once it closes.',
    snippet: defineSnippet({
      id: 'tab-bar-react-keyboard',
      language: 'tsx',
      label: 'While the keyboard is open',
      source:
        '<div>\n  <ReportForm />\n  <TabBar aria-label="Driver" defaultValue="report">\n    {destinations.map(toItem)}\n  </TabBar>\n</div>;',
    }),
  },
  {
    id: 'hide-on-scroll',
    title: 'Out of the way while reading',
    note: 'Scroll down and the bar leaves; scroll up and it is back. Focus moving into the bar brings it back too.',
    snippet: defineSnippet({
      id: 'tab-bar-react-hide-on-scroll',
      language: 'tsx',
      label: 'Out of the way while reading',
      source:
        '<TabBar aria-label="Northwind" defaultValue="orders" hideOnScroll material>\n  {destinations.map(toItem)}\n</TabBar>;',
    }),
  },
  {
    id: 'floating',
    title: 'A capsule clear of the edges',
    note: 'The content dissolves into the ground of the page under the capsule, and answers a press on both sides of it.',
    snippet: defineSnippet({
      id: 'tab-bar-react-floating',
      language: 'tsx',
      label: 'A capsule clear of the edges',
      source:
        '<TabBar aria-label="Northwind" defaultValue="orders" material variant="floating">\n  {destinations.map(toItem)}\n</TabBar>;',
    }),
  },
  {
    id: 'sizes',
    title: 'Three sizes',
    note: '52, 60 and 68 pixels tall, with an icon of 18, 20 and 24.',
    snippet: defineSnippet({
      id: 'tab-bar-react-sizes',
      language: 'tsx',
      label: 'Three sizes',
      source:
        '<TabBar aria-label="Northwind" defaultValue="orders" size="lg">\n  {destinations.map(toItem)}\n</TabBar>;',
    }),
  },
  {
    id: 'icons',
    title: 'A filled icon for the current destination',
    note: 'Two pieces of artwork in one icon: the outline at rest and the filled one while current.',
    snippet: defineSnippet({
      id: 'tab-bar-react-icons',
      language: 'tsx',
      label: 'A filled icon for the current destination',
      source:
        '<TabBarIcon>\n  <Icon data-when="rest">\n    <HomeOutline />\n  </Icon>\n  <Icon data-when="current">\n    <HomeFilled />\n  </Icon>\n</TabBarIcon>;',
    }),
  },
  {
    id: 'wide',
    title: 'From 600 pixels',
    note: 'The label stands beside the icon and the destinations gather in the middle: the bar of a tablet, or of a phone on its side.',
    snippet: defineSnippet({
      id: 'tab-bar-react-wide',
      language: 'tsx',
      label: 'From 600 pixels',
      source:
        '<TabBar aria-label="Northwind" defaultValue="orders" position="static">\n  {destinations.map(toItem)}\n</TabBar>;',
    }),
  },
  {
    id: 'shell',
    title: 'In an application shell',
    note: 'Written as the last child of the shell, the bar takes its last row below 600 pixels and gives way to the side navigation above.',
    snippet: defineSnippet({
      id: 'tab-bar-react-shell',
      language: 'tsx',
      label: 'In an application shell',
      source:
        '<AppShell>\n  <AppShellNav>{sideNavigation}</AppShellNav>\n  <AppShellMain>{page}</AppShellMain>\n  <TabBar aria-label="Northwind" value={section} onValueChange={setSection}>\n    {destinations.map(toItem)}\n  </TabBar>\n</AppShell>;',
    }),
  },
  {
    id: 'routed',
    title: 'With a router',
    note: 'The router marks its own link, and the bar draws what it marks.',
    snippet: defineSnippet({
      id: 'tab-bar-react-routed',
      language: 'tsx',
      label: 'With a router',
      source:
        '<TabBarItem render={(props) => <NavLink {...props} to="/orders" />}>\n  <TabBarIcon>\n    <OrdersIcon />\n  </TabBarIcon>\n  <TabBarLabel>Orders</TabBarLabel>\n</TabBarItem>;',
    }),
  },
  {
    id: 'states',
    title: 'A destination that cannot be opened',
    note: 'A disabled destination refuses the press and stays reachable and read.',
    snippet: defineSnippet({
      id: 'tab-bar-react-states',
      language: 'tsx',
      label: 'A destination that cannot be opened',
      source:
        '<TabBarItem disabled href="/messages" value="messages">\n  <TabBarIcon>\n    <OfflineIcon />\n  </TabBarIcon>\n  <TabBarLabel>Messages</TabBarLabel>\n</TabBarItem>;',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'Colors, height, icon and pill are custom properties of the bar.',
    snippet: defineSnippet({
      id: 'tab-bar-react-custom',
      language: 'tsx',
      label: 'The product’s own look',
      source:
        '<TabBar aria-label="Northwind" className="brand-bar" defaultValue="orders">\n  {destinations.map(toItem)}\n</TabBar>;',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'Size, variant and position from the defaults; the bar states none of them.',
    snippet: defineSnippet({
      id: 'tab-bar-react-defaults',
      language: 'tsx',
      label: 'Set once for the application',
      source:
        '<TabBarDefaultsProvider size="lg" variant="floating">\n  <TabBar aria-label="Northwind" defaultValue="orders">\n    {destinations.map(toItem)}\n  </TabBar>\n</TabBarDefaultsProvider>;',
    }),
  },
];

export const REACT_TAB_BAR_DOCS = {
  tabBar: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'value',
        'string | null',
        '—',
        'TabBar',
        'The current destination, owned by the application. A destination that states current itself, or an aria-current a router wrote on its link, wins over it.',
      ],
      [
        'defaultValue',
        'string',
        '—',
        'TabBar',
        'The current destination an uncontrolled bar starts from.',
      ],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'TabBar',
        'Called before the current destination moves, with the reason: pointer, keyboard or programmatic. request.cancel() refuses the move.',
      ],
      [
        'position',
        "'sticky' | 'fixed' | 'static'",
        'sticky',
        'TabBar',
        'sticky is the last element of what scrolls and needs no padding under the content. fixed holds at the bottom of the viewport wherever it is written. static is a row of the application’s own layout.',
      ],
      [
        'variant',
        "'band' | 'floating'",
        'band',
        'TabBar',
        'band runs from edge to edge; floating is a capsule clear of the edges.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'TabBar',
        'The height of the bar, 52, 60 or 68 pixels, with the icon and the label that go with it.',
      ],
      [
        'material',
        'boolean',
        'false',
        'TabBar',
        'The ground lets the content through, blurred, as it passes under the bar. It is opaque when the reader asks for reduced transparency.',
      ],
      [
        'hideOnScroll',
        'boolean',
        'false',
        'TabBar',
        'The bar leaves after 16 pixels of scroll down and is back after 16 up, at the end of the content, on focus and on a new destination. Ignored when static.',
      ],
      [
        'messages',
        'PartialMessages<TabBarMessages>',
        '—',
        'TabBar',
        'Words laid over the catalog: the landmark’s name (navigation) and the last item with its sheet (more).',
      ],
      [
        'value',
        'string',
        '—',
        'TabBarItem',
        'What the bar’s value names this destination by. A destination the router marks needs none.',
      ],
      [
        'current',
        'boolean',
        '—',
        'TabBarItem',
        'Whether this is the current destination, over the bar’s value.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'TabBarItem',
        'Refuses the press and keeps the destination focusable and read. Opening it to say why it is empty serves the reader better.',
      ],
      [
        'href',
        'string',
        '—',
        'TabBarItem',
        'The address. Without one the destination is a button.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'TabBarItem',
        'Draws the destination with the router’s own link. props carries everything the link needs, the ref included.',
      ],
      [
        'open',
        'boolean',
        '—',
        'TabBarMore',
        'Whether the sheet is open, owned by the application.',
      ],
      ['defaultOpen', 'boolean', 'false', 'TabBarMore', 'Opens the sheet on the first render.'],
      [
        'onOpenChange',
        '(open, request) => void',
        '—',
        'TabBarMore',
        'Called before the sheet opens or closes, with the reason: pointer, keyboard, select, dismiss, escape, outsidePress, back or programmatic. request.cancel() refuses the move.',
      ],
      ['icon', 'ReactNode', 'three dots', 'TabBarMore', 'The artwork of the item.'],
      ['badge', 'ReactNode', '—', 'TabBarMore', 'A TabBarBadge for what waits behind the item.'],
      [
        'panelProps',
        "Omit<DrawerPanelProps, 'children' | 'render'>",
        '—',
        'TabBarMore',
        'What the sheet carries: a class, a style, an id. The sheet stands outside the bar, so a variable written on the bar does not reach it.',
      ],
      [
        'count, max, shape, tone',
        'BadgeProps',
        'danger, solid, sm',
        'TabBarBadge',
        'Every prop of Badge. shape="dot" draws no value: its words are read and not seen.',
      ],
    ]),
    composition: apiRows([
      [
        'children',
        'TabBarItem, TabBarMore',
        '—',
        'TabBar',
        'Three to five destinations. TabBarMore, when there is one, is the last.',
      ],
      [
        'children',
        'TabBarIcon, TabBarLabel, TabBarBadge',
        '—',
        'TabBarItem',
        'In this order, so the name of the link reads label, count, unit.',
      ],
      ['children', 'TabBarItem', '—', 'TabBarMore', 'The destinations of the sheet.'],
      [
        'TabBarDefaultsProvider',
        'Partial<TabBarDefaults>',
        '—',
        'the application',
        'Size, variant, position, material and hideOnScroll for every bar under it.',
      ],
      [
        'data-when',
        "'rest' | 'current'",
        '—',
        'a child of TabBarIcon',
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
      'The label is always visible. The icon is hidden from assistive technology, and a badge is read after the label, with its unit as VisuallyHidden content.',
      'Each target is as wide as its column. It is at least 51 pixels tall in a bar below 600 pixels, and at least 36 in a wider one.',
      'What the browser scrolls into view stops above the bar, so focus never lands under it.',
      'A bar that had left comes back when focus moves into it, and a focus the reader sees holds it.',
      'The last item is a button with aria-haspopup="dialog". Its sheet takes focus, and gives it back on Escape.',
      'The motion follows the theme, which shortens it to an instant under reduced motion.',
    ],
    snippets: [
      defineSnippet({
        id: 'tab-bar-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<nav data-ui="tab-bar" data-part="root" aria-label="Northwind">\n  <ul data-part="list">\n    <li data-part="item">\n      <a data-part="link" href="/orders" aria-current="page">\n        <span data-part="icon" aria-hidden="true" />\n        <span data-part="label">Orders</span>\n      </a>\n    </li>\n  </ul>\n</nav>;',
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
