import fabTokens from '@slotted/styles/fab/tokens.json';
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

const FAB_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-fab-background':
    'The ground of the button. Its hover, pressed and progress tones are drawn from it.',
  '--slotted-fab-color': 'The mark and the label.',
  '--slotted-fab-border-color':
    'The hairline of the button, which a tone on the page’s own ground needs.',
  '--slotted-fab-shadow': 'The lift of the button over the page.',
  '--slotted-fab-glow-color':
    'The colored light under an accent button; transparent takes it away.',
  '--slotted-fab-size': 'The height of the button, and its width while the label is folded.',
  '--slotted-fab-radius': 'The corner. The focus ring, the progress and the press follow it.',
  '--slotted-fab-icon-size': 'The box of the mark.',
  '--slotted-fab-gap': 'The distance between the mark and the label.',
  '--slotted-fab-font-size': 'The size of the label.',
  '--slotted-fab-font-weight': 'The weight of the label.',
  '--slotted-fab-offset': 'How far the button stands from the edges, the safe area apart.',
  '--slotted-fab-ring-color':
    'The line of a progress, and of what was read on the way back to the top.',
  '--slotted-fab-ring-width': 'The thickness of that line.',
  '--slotted-fab-badge-ring-color':
    'The line that parts a badge from the button: the ground of the page.',
  '--slotted-fab-action-background': 'The ground of an action, circle and tag.',
  '--slotted-fab-action-color': 'The mark and the label of an action.',
  '--slotted-fab-action-size': 'The circle of an action.',
  '--slotted-fab-actions-gap': 'The distance between two actions.',
  '--slotted-fab-scrim-color': 'What covers the page under open actions with scrim.',
  '--slotted-fab-fold-duration':
    'How long the width, the mark and the actions take to change: opening is one movement.',
  '--slotted-fab-fold-easing': 'The curve of that movement.',
  '--slotted-fab-enter-duration':
    'How long the button takes to come back, after a scroll or with visible.',
  '--slotted-fab-enter-easing': 'The curve of that way in.',
  '--slotted-fab-exit-duration': 'How long the button takes to leave.',
  '--slotted-fab-exit-easing': 'The curve of that way out.',
};

export const REACT_FAB_TOKENS = (fabTokens as readonly string[]).map((name) => ({
  name,
  purpose: FAB_TOKEN_PURPOSES[name] ?? 'A theme decision Fab reads.',
}));

const imports: ReferenceImport = {
  source:
    "import {\n  Fab,\n  FabAction,\n  FabActions,\n  FabButton,\n  FabIcon,\n  FabLabel,\n} from '@slotted/react/fab';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: true,
    purpose:
      'A line of no height at the edge the placement names. It takes no room in the page and lets every press through. It carries data-ui="fab", the look, the place and the open state.',
  },
  {
    part: 'stack',
    element: 'div',
    required: true,
    purpose:
      'What stands on that line and moves as one: under a drag, over a toast, over the virtual keyboard.',
  },
  {
    part: 'button',
    element: 'button | a',
    required: true,
    purpose: 'The action, or what opens the actions.',
  },
  {
    part: 'icon',
    element: 'span',
    required: true,
    purpose:
      'The mark, out of the accessibility tree. It turns into a cross while the actions are open, into the loader while the button waits and into a check at the end of a progress.',
  },
  {
    part: 'face',
    element: 'span',
    required: true,
    purpose:
      'What an icon or a label shows. While the content changes, a copy of the old one leaves over it.',
  },
  {
    part: 'label',
    element: 'span',
    required: true,
    purpose:
      'One to three words that start with a verb. It is the accessible name, seen or folded.',
  },
  {
    part: 'badge',
    element: 'span',
    required: false,
    purpose: 'A count or a dot on the shoulder of the button, read after the label.',
  },
  {
    part: 'ring',
    element: 'svg',
    required: false,
    purpose:
      'The outline of the button while it draws a progress: it follows a circle, a pill and a rounded square.',
  },
  {
    part: 'actions',
    element: 'div',
    required: false,
    purpose: 'The menu of two to six actions that open from the button.',
  },
  {
    part: 'action',
    element: 'button | a',
    required: false,
    purpose:
      'One action: its icon in a circle and its label on a tag beside it, or over it in a row.',
  },
  {
    part: 'scrim',
    element: 'div',
    required: false,
    purpose: 'Dims the page while the actions are open.',
  },
  {
    part: 'group',
    element: 'div',
    required: false,
    purpose: 'Two to five buttons on one surface, each with its label under its icon.',
  },
  {
    part: 'back-to-top',
    element: 'button',
    required: false,
    purpose:
      'A small button that takes the reader to the top, with an outline that says how much was read.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'basic',
    title: 'The action of a screen',
    note: 'Scroll the list: the label folds away on the way down and is back on the way up. The last row ends clear of the button.',
    snippet: defineSnippet({
      id: 'fab-react-basic',
      language: 'tsx',
      label: 'The action of a screen',
      source:
        '<div style={{ paddingBlockEnd: \'var(--slotted-fab-clearance)\' }}>\n  <OrderList />\n  <Fab>\n    <FabButton onClick={createOrder}>\n      <FabIcon>\n        <Icon>\n          <Glyph name="plus" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>New order</FabLabel>\n    </FabButton>\n  </Fab>\n</div>;',
    }),
  },
  {
    id: 'tasks',
    title: 'In a whole screen',
    note: 'Create a task and undo it from the toast: the button stands over the tab bar, and over the toast while it is there.',
    snippet: defineSnippet({
      id: 'fab-react-tasks',
      language: 'tsx',
      label: 'In a whole screen',
      source:
        '<div className="screen">\n  <TaskList />\n  <Fab>\n    <FabButton>\n      <FabIcon>\n        <Icon>\n          <Glyph name="plus" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>New task</FabLabel>\n    </FabButton>\n    <FabActions scrim>{kinds.map(toAction)}</FabActions>\n  </Fab>\n  <TabBar aria-label="Northwind">{sections.map(toItem)}</TabBar>\n</div>;',
    }),
  },
  {
    id: 'actions',
    title: 'Kinds of one action',
    note: 'Open them: the mark turns into a cross and each action comes with its label. The arrow keys walk them, and Escape gives the focus back.',
    snippet: defineSnippet({
      id: 'fab-react-actions',
      language: 'tsx',
      label: 'Kinds of one action',
      source:
        '<Fab>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Create</FabLabel>\n  </FabButton>\n  <FabActions scrim>\n    <FabAction onClick={createOrder}>\n      <FabIcon>\n        <Icon>\n          <Glyph name="inbox" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Order</FabLabel>\n    </FabAction>\n    <FabAction onClick={createInvoice}>\n      <FabIcon>\n        <Icon>\n          <Glyph name="file-text" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Invoice</FabLabel>\n    </FabAction>\n  </FabActions>\n</Fab>;',
    }),
  },
  {
    id: 'directions',
    title: 'In a row',
    note: 'direction opens the actions in a row, each label over its icon. Without it they open away from the edge the button stands at.',
    snippet: defineSnippet({
      id: 'fab-react-directions',
      language: 'tsx',
      label: 'In a row',
      source:
        '<Fab>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Attach</FabLabel>\n  </FabButton>\n  <FabActions direction="start">\n    <FabAction>\n      <FabIcon>\n        <Icon>\n          <Glyph name="file-image" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Photo</FabLabel>\n    </FabAction>\n    <FabAction>\n      <FabIcon>\n        <Icon>\n          <Glyph name="paperclip" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>File</FabLabel>\n    </FabAction>\n  </FabActions>\n</Fab>;',
    }),
  },
  {
    id: 'hide-on-scroll',
    title: 'Out of the way while reading',
    note: 'Scroll down: the button leaves by the edge as it is. It is back on the way up, or once the scroll has rested for 600 milliseconds.',
    snippet: defineSnippet({
      id: 'fab-react-hide-on-scroll',
      language: 'tsx',
      label: 'Out of the way while reading',
      source:
        '<Fab hideOnScroll>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>New alert</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'visible',
    title: 'Away while something else is done',
    note: 'Select rows: the button leaves in motion and out of the tab order, and comes back with the last row let go.',
    snippet: defineSnippet({
      id: 'fab-react-visible',
      language: 'tsx',
      label: 'Away while something else is done',
      source:
        '<Fab visible={!selecting}>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="pencil" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Write</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'swap',
    title: 'One button for three screens',
    note: 'Change the tab: the old mark and words leave, the new ones follow from the same place, and the width goes with them.',
    snippet: defineSnippet({
      id: 'fab-react-swap',
      language: 'tsx',
      label: 'One button for three screens',
      source:
        '<Fab>\n  <FabButton onClick={section.create}>\n    <FabIcon>\n      <Icon>\n        <Glyph name={section.glyph} />\n      </Icon>\n    </FabIcon>\n    <FabLabel>{section.action}</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'progress',
    title: 'Work drawn on the outline',
    note: 'Start the upload: the line goes around the outline as it grows, closes at 100 and gives way to a check.',
    snippet: defineSnippet({
      id: 'fab-react-progress',
      language: 'tsx',
      label: 'Work drawn on the outline',
      source:
        '<Fab>\n  <FabButton progress={progress} onClick={start} onComplete={addFile}>\n    <FabIcon>\n      <Icon>\n        <Glyph name="upload" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Upload a photo</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'loading',
    title: 'Work with no measure',
    note: 'Refresh: the mark turns into the loader and the press is refused until it ends.',
    snippet: defineSnippet({
      id: 'fab-react-loading',
      language: 'tsx',
      label: 'Work with no measure',
      source:
        '<Fab>\n  <FabButton loading={loading} onClick={refresh}>\n    <FabIcon>\n      <Icon>\n        <Glyph name="rotate-cw" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Refresh</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'badge',
    title: 'A count on the shoulder',
    note: 'Add a product: a light leaves the badge once as the count grows.',
    snippet: defineSnippet({
      id: 'fab-react-badge',
      language: 'tsx',
      label: 'A count on the shoulder',
      source:
        '<Fab extended={false}>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="inbox" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Review order</FabLabel>\n    <FabBadge count={count}>\n      <VisuallyHidden>items</VisuallyHidden>\n    </FabBadge>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'shortcut',
    title: 'With a key of its own',
    note: 'Rest the pointer on the button: the hint says the label and the key.',
    snippet: defineSnippet({
      id: 'fab-react-shortcut',
      language: 'tsx',
      label: 'With a key of its own',
      source:
        '<Fab extended={false}>\n  <FabButton shortcut="c">\n    <FabIcon>\n      <Icon>\n        <Glyph name="pencil" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Compose</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'movable',
    title: 'Moved by the reader',
    note: 'Drag the button, or press an arrow key on it: it goes on to the nearest of six places.',
    snippet: defineSnippet({
      id: 'fab-react-movable',
      language: 'tsx',
      label: 'Moved by the reader',
      source:
        '<Fab movable placement={placement} onPlacementChange={setPlacement}>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="mic" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Talk to dispatch</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'back-to-top',
    title: 'Back to the top',
    note: 'Scroll down: the small button comes after 120 pixels, and its outline says how much was read.',
    snippet: defineSnippet({
      id: 'fab-react-back-to-top',
      language: 'tsx',
      label: 'Back to the top',
      source:
        '<Fab>\n  <FabBackToTop />\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="download" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Export</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'group',
    title: 'Two to five on one surface',
    note: 'Each button keeps its label under its icon, and the group has a name of its own.',
    snippet: defineSnippet({
      id: 'fab-react-group',
      language: 'tsx',
      label: 'Two to five on one surface',
      source:
        '<Fab shape="rounded" tone="surface">\n  <FabGroup aria-label="Help">\n    <FabButton>\n      <FabIcon>\n        <Icon>\n          <Glyph name="circle-question" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Guide</FabLabel>\n    </FabButton>\n    <FabButton>\n      <FabIcon>\n        <Icon>\n          <Glyph name="play" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Tour</FabLabel>\n    </FabButton>\n  </FabGroup>\n</Fab>;',
    }),
  },
  {
    id: 'toast',
    title: 'With a toast',
    note: 'Finish a task: the button rises over the toast and comes back down as it leaves. Nothing is wired between the two.',
    snippet: defineSnippet({
      id: 'fab-react-toast',
      language: 'tsx',
      label: 'With a toast',
      source:
        '<div>\n  <Fab>\n    <FabButton onClick={() => toaster.show({ title: \'Task finished\' })}>\n      <FabIcon>\n        <Icon>\n          <Glyph name="check" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Finish</FabLabel>\n    </FabButton>\n  </Fab>\n  <ToastRegion toaster={toaster} />\n</div>;',
    }),
  },
  {
    id: 'clearance',
    title: 'The room it takes',
    note: 'A list laid out by script reads the number; a list in CSS reads the custom property.',
    snippet: defineSnippet({
      id: 'fab-react-clearance',
      language: 'tsx',
      label: 'The room it takes',
      source:
        'const clearance = useFabClearance();\n\nreturn <VirtualList paddingEnd={clearance} rows={rows} />;',
    }),
  },
  {
    id: 'pane',
    title: 'In a pane',
    note: 'The button holds the corner of the list, and the detail beside it keeps its own.',
    snippet: defineSnippet({
      id: 'fab-react-pane',
      language: 'tsx',
      label: 'In a pane',
      source:
        '<section className="scrolling-pane">\n  <DraftList />\n  <Fab position="sticky">\n    <FabButton>\n      <FabIcon>\n        <Icon>\n          <Glyph name="pencil" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>Write</FabLabel>\n    </FabButton>\n  </Fab>\n</section>;',
    }),
  },
  {
    id: 'placements',
    title: 'Nine places',
    note: 'A corner, the middle of an edge or the middle of the pane.',
    snippet: defineSnippet({
      id: 'fab-react-placements',
      language: 'tsx',
      label: 'Nine places',
      source:
        '<Fab placement="bottom-center">\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>New order</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'sizes',
    title: 'Three sizes',
    note: '40, 56 and 72 pixels, with a mark of 20, 24 and 32.',
    snippet: defineSnippet({
      id: 'fab-react-sizes',
      language: 'tsx',
      label: 'Three sizes',
      source:
        '<Fab size="lg">\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>New order</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'tones',
    title: 'Three tones',
    note: 'accent for the action of the screen, secondary and surface for a quieter one.',
    snippet: defineSnippet({
      id: 'fab-react-tones',
      language: 'tsx',
      label: 'Three tones',
      source:
        '<Fab tone="surface">\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="pencil" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Compose</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'shapes',
    title: 'Two shapes',
    note: 'A circle that opens into a pill, and a square with soft corners.',
    snippet: defineSnippet({
      id: 'fab-react-shapes',
      language: 'tsx',
      label: 'Two shapes',
      source:
        '<Fab shape="rounded">\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>New order</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'states',
    title: 'Every state, seen and folded',
    note: 'At rest, waiting, drawing a progress and refusing the press.',
    snippet: defineSnippet({
      id: 'fab-react-states',
      language: 'tsx',
      label: 'Every state, seen and folded',
      source:
        '<Fab>\n  <FabButton disabled>\n    <FabIcon>\n      <Icon>\n        <Glyph name="upload" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Upload</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'links',
    title: 'Links',
    note: 'The button and each action may be a link, and the application’s router draws it.',
    snippet: defineSnippet({
      id: 'fab-react-links',
      language: 'tsx',
      label: 'Links',
      source:
        '<Fab>\n  <FabButton render={(props) => <RouterLink {...props} to="/orders/new" />}>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>New order</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'controlled',
    title: 'Opened by the application',
    note: 'The page says why the actions last opened or closed. Under a mouse they open on hover.',
    snippet: defineSnippet({
      id: 'fab-react-controlled',
      language: 'tsx',
      label: 'Opened by the application',
      source:
        '<Fab\n  open={open}\n  openOnHover\n  onOpenChange={(next, request) => {\n    setOpen(next);\n    setReason(request.reason);\n  }}\n>\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="plus" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Receive</FabLabel>\n  </FabButton>\n  <FabActions>{ways.map(toAction)}</FabActions>\n</Fab>;',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'Colors, corner, size and motion are custom properties of the root.',
    snippet: defineSnippet({
      id: 'fab-react-custom',
      language: 'tsx',
      label: 'The product’s own look',
      source:
        '<Fab className="brand-fab">\n  <FabButton>\n    <FabIcon>\n      <Icon>\n        <Glyph name="pencil" />\n      </Icon>\n    </FabIcon>\n    <FabLabel>Sketch</FabLabel>\n  </FabButton>\n</Fab>;',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'Tone, shape and position from the defaults; the second button states a tone of its own.',
    snippet: defineSnippet({
      id: 'fab-react-defaults',
      language: 'tsx',
      label: 'Set once for the application',
      source:
        '<FabDefaultsProvider shape="rounded" tone="surface">\n  <Fab>\n    <FabButton>\n      <FabIcon>\n        <Icon>\n          <Glyph name="plus" />\n        </Icon>\n      </FabIcon>\n      <FabLabel>New order</FabLabel>\n    </FabButton>\n  </Fab>\n</FabDefaultsProvider>;',
    }),
  },
];

export const REACT_FAB_DOCS = {
  fab: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      ['open', 'boolean', '—', 'Fab', 'Whether the actions are open, owned by the application.'],
      ['defaultOpen', 'boolean', 'false', 'Fab', 'Opens the actions on the first render.'],
      [
        'onOpenChange',
        '(open, request) => void',
        '—',
        'Fab',
        'Called before the actions open or close, with the reason: pointer, keyboard, select, escape, outsidePress, back, blur or programmatic. request.cancel() refuses the change.',
      ],
      [
        'placement',
        "'top-start' | 'top-center' | 'top-end' | 'center-start' | 'center-center' | 'center-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'",
        'bottom-end',
        'Fab',
        'Where the button stands. Present, the application owns the place, and a movable button asks for another through onPlacementChange.',
      ],
      [
        'defaultPlacement',
        'FabPlacement',
        'bottom-end',
        'Fab',
        'The place a button the reader moves starts at.',
      ],
      [
        'onPlacementChange',
        '(placement, request) => void',
        '—',
        'Fab',
        'Called before a movable button takes another place, with the reason: pointer or keyboard. Store the word it gives to keep the place.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'Fab',
        '40, 56 or 72 pixels, with the mark, the label and the margins that go with it.',
      ],
      [
        'tone',
        "'accent' | 'secondary' | 'surface'",
        'accent',
        'Fab',
        'accent for the action of the screen; secondary and surface for a quieter one, such as a tool or the way back to the top.',
      ],
      [
        'shape',
        "'full' | 'rounded'",
        'full',
        'Fab',
        'full is a circle that opens into a pill; rounded a square with soft corners.',
      ],
      [
        'extended',
        "'auto' | boolean",
        'auto',
        'Fab',
        'auto shows the label at the top and folds it away while the reader scrolls down. true keeps it seen. false keeps it away, and a hint shows it on hover, on focus and after a long press.',
      ],
      [
        'position',
        "'fixed' | 'sticky'",
        'fixed',
        'Fab',
        'fixed is a place of the viewport wherever the button is written. sticky is a place of the pane it is written in, as a child of what scrolls.',
      ],
      [
        'hideOnScroll',
        'boolean',
        'false',
        'Fab',
        'The button leaves whole after 16 pixels of scroll down and is back after 16 up, or once the scroll rests. For a list whose last column is a control. Focus and open actions hold it.',
      ],
      [
        'revealDelay',
        'number',
        '600',
        'Fab',
        'How long the scroll rests before hideOnScroll brings the button back, in milliseconds.',
      ],
      [
        'visible',
        'boolean',
        'true',
        'Fab',
        'false takes the button away in motion, out of the tab order and out of the accessibility tree: while rows are selected, or a form is open.',
      ],
      [
        'movable',
        'boolean',
        'false',
        'Fab',
        'The reader drags the button to another of six places, or moves it with the arrow keys. It never leaves the screen nor stands under a header.',
      ],
      [
        'openOnHover',
        'boolean',
        'false',
        'Fab',
        'A mouse opens the actions by resting on the button. A finger and the keyboard still press.',
      ],
      [
        'haptics',
        'boolean',
        'true',
        'Fab',
        'A tick of 8 milliseconds as the actions open, a progress ends and a drag lands, where the platform vibrates.',
      ],
      [
        'scroller',
        'HTMLElement | RefObject<HTMLElement>',
        'the nearest one',
        'Fab',
        'What the reader scrolls, where the button is not written inside it.',
      ],
      [
        'messages',
        'PartialMessages<FabMessages>',
        '—',
        'Fab',
        'Words laid over the catalog: backToTop, complete, loading and progress.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'FabButton',
        'Refuses the press and keeps the button focusable and read.',
      ],
      [
        'loading',
        'boolean',
        'false',
        'FabButton',
        'The mark turns into the loader and the press is refused, for work with no measure.',
      ],
      [
        'progress',
        'number | null',
        '—',
        'FabButton',
        'How much of the work is done, from 0 to 100, drawn on the outline while the mark stays. At 100 the outline closes, a check is shown for 1.8 seconds and the button is itself again. null draws none.',
      ],
      ['onComplete', '() => void', '—', 'FabButton', 'Called once as progress reaches 100.'],
      [
        'shortcut',
        'string',
        '—',
        'FabButton',
        'A key such as "c" or "mod+k", shown in the hint and written to aria-keyshortcuts. The application listens for it.',
      ],
      [
        'tooltip',
        'boolean',
        'true',
        'FabButton',
        'false leaves the hint to the application. The hint shows only while the label is not seen.',
      ],
      [
        'onClick',
        'MouseEventHandler',
        '—',
        'FabButton, FabAction',
        'The press. It is not called while the button or the action refuses it, and a preventDefault() in it keeps the actions as they are.',
      ],
      [
        'href',
        'string',
        '—',
        'FabButton, FabAction',
        'The address. With one the element is a link.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'FabButton, FabAction',
        'Draws the element with the router’s own link. props carries everything the link needs, the ref included.',
      ],
      [
        'direction',
        "'up' | 'down' | 'start' | 'end'",
        'away from the edge',
        'FabActions',
        'Where the actions open to. start and end draw a row, with each label over its icon.',
      ],
      [
        'closeOnSelect',
        'boolean',
        'true',
        'FabActions',
        'false keeps the actions open after a press, for one that is pressed more than once.',
      ],
      [
        'scrim',
        'boolean',
        'false',
        'FabActions',
        'Dims the page while the actions are open. A press on it closes them.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'FabAction',
        'Refuses the press and keeps the action reachable by the arrow keys.',
      ],
      [
        'threshold',
        'number',
        '120',
        'FabBackToTop',
        'How far down the reader is before the button comes, in pixels.',
      ],
      [
        'count, max, shape, tone',
        'BadgeProps',
        'danger, solid, sm',
        'FabBadge',
        'Every prop of Badge. shape="dot" draws no value: its words are read and not seen.',
      ],
    ]),
    composition: apiRows([
      [
        'children',
        'FabButton, FabActions, FabGroup, FabBackToTop',
        '—',
        'Fab',
        'One FabButton, with FabActions beside it when the action has kinds. A FabGroup, or a FabBackToTop, takes the place of the button or stands over it.',
      ],
      [
        'children',
        'FabIcon, FabLabel, FabBadge',
        '—',
        'FabButton',
        'In this order, so the name reads label, count, unit. Another icon or another label written in them takes its place in motion.',
      ],
      [
        'children',
        'FabAction',
        '—',
        'FabActions',
        'Two to six, each a FabIcon and a FabLabel. A longer list is navigation and belongs to a Drawer.',
      ],
      [
        'children',
        'FabButton',
        '—',
        'FabGroup',
        'Two to five, each a FabIcon and a FabLabel. Name what they have in common with aria-label.',
      ],
      [
        'children',
        'ReactNode',
        'an arrow',
        'FabBackToTop',
        'Artwork that takes the place of the arrow.',
      ],
      [
        'FabDefaultsProvider',
        'Partial<FabDefaults>',
        '—',
        'the application',
        'Size, tone, shape, placement, position, extended, hideOnScroll and haptics for every button under it.',
      ],
      [
        'useFabDefaults',
        '() => FabDefaults',
        '—',
        'the application',
        'What the buttons under the nearest provider start from.',
      ],
      [
        'useFabClearance',
        '() => number',
        '—',
        'the application',
        'The room the buttons take at the bottom, in pixels, for a list laid out by script. 0 with no button and in a server render.',
      ],
      [
        '--slotted-fab-clearance',
        'length',
        '—',
        'what scrolls',
        'The room the button takes at the bottom, from the edge to the air above it. End the content with it as padding, so the last row is never under the button.',
      ],
    ]),
    accessibility: [
      'The button is a native button, or a link with an href. Its label is its name in every state: folded, the label stays in the accessibility tree.',
      'A button with neither a FabLabel nor an aria-label is reported in development.',
      'A badge is read after the label, with its unit as VisuallyHidden content: "Review order 3 items".',
      'With actions the button is a menu button: aria-haspopup, aria-expanded and aria-controls, and each action is a menuitem of a menu named by the button.',
      'Enter, Space and ArrowDown open the actions at the first one, ArrowUp at the last. Escape closes them and gives the focus back, and Tab closes them and moves on.',
      'Opened by a finger, the menu itself takes the focus, so no action looks chosen under the finger.',
      'disabled, loading and a running progress refuse the press with aria-disabled and keep the button reachable. A progress is announced at every quarter and at the end, politely.',
      'A movable button also moves with the arrow keys, so no drag is needed (WCAG 2.5.7). With actions, ArrowUp and ArrowDown open them.',
      'Hidden by visible, the button leaves the tab order and the accessibility tree. Hidden by the scroll, it comes back as focus moves into it.',
      'Every target is at least 48 pixels, at the smallest size too, and what the browser scrolls into view stops above the button.',
      'Under reduced motion places change at once, nothing turns, and opacity still fades.',
    ],
    snippets: [
      defineSnippet({
        id: 'fab-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="fab" data-part="root" data-placement="bottom-end">\n  <div data-part="stack">\n    <div data-part="actions" role="menu">\n      <button data-part="action" role="menuitem" type="button">\n        <span data-part="icon" aria-hidden="true" />\n        <span data-part="label">Order</span>\n      </button>\n    </div>\n    <button data-part="button" type="button" aria-haspopup="menu" aria-expanded="false">\n      <span data-part="icon" aria-hidden="true" />\n      <span data-part="label">Create</span>\n    </button>\n  </div>\n</div>;',
      }),
      defineSnippet({
        id: 'fab-clearance',
        language: 'css',
        label: 'The end of a list under the button',
        source:
          '.order-list {\n  /* The last row is never under the button. */\n  padding-block-end: var(--slotted-fab-clearance);\n}',
      }),
      defineSnippet({
        id: 'fab-theming',
        language: 'css',
        label: 'The product’s own look, in one class',
        source:
          '.brand-fab {\n  --slotted-fab-background: var(--slotted-surface-inverse);\n  --slotted-fab-color: var(--slotted-text-inverse);\n  --slotted-fab-radius: var(--slotted-radius-lg);\n  --slotted-fab-size: 64px;\n  /* Opening, folding and the way in, as quick or as calm as the product. */\n  --slotted-fab-fold-duration: 400ms;\n  --slotted-fab-enter-duration: 400ms;\n}',
      }),
    ],
  },
} as const;
