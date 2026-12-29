import fabTokens from '@slotted/styles/fab/tokens.json';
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

export const ANGULAR_FAB_TOKENS = (fabTokens as readonly string[]).map((name) => ({
  name,
  purpose: FAB_TOKEN_PURPOSES[name] ?? 'A theme decision slFab reads.',
}));

const imports: ReferenceImport = {
  source:
    "import {\n  SlFab,\n  SlFabAction,\n  SlFabActions,\n  SlFabButton,\n  SlFabIcon,\n  SlFabLabel,\n} from '@slotted/angular/fab';",
  selector: '[slFab]',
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
      id: 'fab-angular-basic',
      language: 'angular',
      label: 'The action of a screen',
      source:
        '<div style="padding-block-end: var(--slotted-fab-clearance)">\n  <app-order-list />\n  <div slFab>\n    <button slFabButton (click)="createOrder()">\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="plus"></svg></span>\n      </span>\n      <span slFabLabel>New order</span>\n    </button>\n  </div>\n</div>',
    }),
  },
  {
    id: 'tasks',
    title: 'In a whole screen',
    note: 'Create a task and undo it from the toast: the button stands over the tab bar, and over the toast while it is there.',
    snippet: defineSnippet({
      id: 'fab-angular-tasks',
      language: 'angular',
      label: 'In a whole screen',
      source:
        '<div class="screen">\n  <app-task-list />\n  <div slFab>\n    <button slFabButton>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="plus"></svg></span>\n      </span>\n      <span slFabLabel>New task</span>\n    </button>\n    <div slFabActions scrim>\n      @for (kind of kinds; track kind.label) {\n        <button slFabAction (click)="create(kind)">\n          <span slFabIcon>\n            <span slIcon><svg slGlyph [name]="kind.glyph"></svg></span>\n          </span>\n          <span slFabLabel>{{ kind.label }}</span>\n        </button>\n      }\n    </div>\n  </div>\n  <nav slTabBar aria-label="Northwind"><!-- the destinations --></nav>\n</div>',
    }),
  },
  {
    id: 'actions',
    title: 'Kinds of one action',
    note: 'Open them: the mark turns into a cross and each action comes with its label. The arrow keys walk them, and Escape gives the focus back.',
    snippet: defineSnippet({
      id: 'fab-angular-actions',
      language: 'angular',
      label: 'Kinds of one action',
      source:
        '<div slFab>\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>Create</span>\n  </button>\n  <div slFabActions scrim>\n    <button slFabAction (click)="createOrder()">\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="inbox"></svg></span>\n      </span>\n      <span slFabLabel>Order</span>\n    </button>\n    <button slFabAction (click)="createInvoice()">\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="file-text"></svg></span>\n      </span>\n      <span slFabLabel>Invoice</span>\n    </button>\n  </div>\n</div>',
    }),
  },
  {
    id: 'directions',
    title: 'In a row',
    note: 'direction opens the actions in a row, each label over its icon. Without it they open away from the edge the button stands at.',
    snippet: defineSnippet({
      id: 'fab-angular-directions',
      language: 'angular',
      label: 'In a row',
      source:
        '<div slFab>\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>Attach</span>\n  </button>\n  <div slFabActions direction="start">\n    <button slFabAction>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="file-image"></svg></span>\n      </span>\n      <span slFabLabel>Photo</span>\n    </button>\n    <button slFabAction>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="paperclip"></svg></span>\n      </span>\n      <span slFabLabel>File</span>\n    </button>\n  </div>\n</div>',
    }),
  },
  {
    id: 'hide-on-scroll',
    title: 'Out of the way while reading',
    note: 'Scroll down: the button leaves by the edge as it is. It is back on the way up, or once the scroll has rested for 600 milliseconds.',
    snippet: defineSnippet({
      id: 'fab-angular-hide-on-scroll',
      language: 'angular',
      label: 'Out of the way while reading',
      source:
        '<div slFab hideOnScroll>\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>New alert</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'visible',
    title: 'Away while something else is done',
    note: 'Select rows: the button leaves in motion and out of the tab order, and comes back with the last row let go.',
    snippet: defineSnippet({
      id: 'fab-angular-visible',
      language: 'angular',
      label: 'Away while something else is done',
      source:
        '<div slFab [visible]="!selecting()">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="pencil"></svg></span>\n    </span>\n    <span slFabLabel>Write</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'swap',
    title: 'One button for three screens',
    note: 'Change the tab: the old mark and words leave, the new ones follow from the same place, and the width goes with them.',
    snippet: defineSnippet({
      id: 'fab-angular-swap',
      language: 'angular',
      label: 'One button for three screens',
      source:
        '<div slFab>\n  <button slFabButton (click)="create()">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph [name]="section().glyph"></svg></span>\n    </span>\n    <span slFabLabel>{{ section().action }}</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'progress',
    title: 'Work drawn on the outline',
    note: 'Start the upload: the line goes around the outline as it grows, closes at 100 and gives way to a check.',
    snippet: defineSnippet({
      id: 'fab-angular-progress',
      language: 'angular',
      label: 'Work drawn on the outline',
      source:
        '<div slFab>\n  <button slFabButton [progress]="progress()" (click)="start()" (complete)="addFile()">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="upload"></svg></span>\n    </span>\n    <span slFabLabel>Upload a photo</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'loading',
    title: 'Work with no measure',
    note: 'Refresh: the mark turns into the loader and the press is refused until it ends.',
    snippet: defineSnippet({
      id: 'fab-angular-loading',
      language: 'angular',
      label: 'Work with no measure',
      source:
        '<div slFab>\n  <button slFabButton [loading]="loading()" (click)="refresh()">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="rotate-cw"></svg></span>\n    </span>\n    <span slFabLabel>Refresh</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'badge',
    title: 'A count on the shoulder',
    note: 'Add a product: a light leaves the badge once as the count grows.',
    snippet: defineSnippet({
      id: 'fab-angular-badge',
      language: 'angular',
      label: 'A count on the shoulder',
      source:
        '<div slFab [extended]="false">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="inbox"></svg></span>\n    </span>\n    <span slFabLabel>Review order</span>\n    <span slFabBadge [count]="count()"><span slVisuallyHidden>items</span></span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'shortcut',
    title: 'With a key of its own',
    note: 'Rest the pointer on the button: the hint says the label and the key.',
    snippet: defineSnippet({
      id: 'fab-angular-shortcut',
      language: 'angular',
      label: 'With a key of its own',
      source:
        '<div slFab [extended]="false">\n  <button slFabButton shortcut="c">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="pencil"></svg></span>\n    </span>\n    <span slFabLabel>Compose</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'movable',
    title: 'Moved by the reader',
    note: 'Drag the button, or press an arrow key on it: it goes on to the nearest of six places.',
    snippet: defineSnippet({
      id: 'fab-angular-movable',
      language: 'angular',
      label: 'Moved by the reader',
      source:
        '<div slFab movable [(placement)]="placement">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="mic"></svg></span>\n    </span>\n    <span slFabLabel>Talk to dispatch</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'back-to-top',
    title: 'Back to the top',
    note: 'Scroll down: the small button comes after 120 pixels, and its outline says how much was read.',
    snippet: defineSnippet({
      id: 'fab-angular-back-to-top',
      language: 'angular',
      label: 'Back to the top',
      source:
        '<div slFab>\n  <button slFabBackToTop></button>\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="download"></svg></span>\n    </span>\n    <span slFabLabel>Export</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'group',
    title: 'Two to five on one surface',
    note: 'Each button keeps its label under its icon, and the group has a name of its own.',
    snippet: defineSnippet({
      id: 'fab-angular-group',
      language: 'angular',
      label: 'Two to five on one surface',
      source:
        '<div slFab shape="rounded" tone="surface">\n  <div slFabGroup aria-label="Help">\n    <button slFabButton>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="circle-question"></svg></span>\n      </span>\n      <span slFabLabel>Guide</span>\n    </button>\n    <button slFabButton>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="play"></svg></span>\n      </span>\n      <span slFabLabel>Tour</span>\n    </button>\n  </div>\n</div>',
    }),
  },
  {
    id: 'toast',
    title: 'With a toast',
    note: 'Finish a task: the button rises over the toast and comes back down as it leaves. Nothing is wired between the two.',
    snippet: defineSnippet({
      id: 'fab-angular-toast',
      language: 'angular',
      label: 'With a toast',
      source:
        '<div slFab>\n  <button slFabButton (click)="finish()">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="check"></svg></span>\n    </span>\n    <span slFabLabel>Finish</span>\n  </button>\n</div>\n<sl-toast-region placement="bottom" />',
    }),
  },
  {
    id: 'clearance',
    title: 'The room it takes',
    note: 'A list laid out by script reads the number; a list in CSS reads the custom property.',
    snippet: defineSnippet({
      id: 'fab-angular-clearance',
      language: 'angular',
      label: 'The room it takes',
      source: '<app-virtual-list [paddingEnd]="clearance()" [rows]="rows" />',
    }),
  },
  {
    id: 'pane',
    title: 'In a pane',
    note: 'The button holds the corner of the list, and the detail beside it keeps its own.',
    snippet: defineSnippet({
      id: 'fab-angular-pane',
      language: 'angular',
      label: 'In a pane',
      source:
        '<section class="scrolling-pane">\n  <app-draft-list />\n  <div slFab position="sticky">\n    <button slFabButton>\n      <span slFabIcon>\n        <span slIcon><svg slGlyph name="pencil"></svg></span>\n      </span>\n      <span slFabLabel>Write</span>\n    </button>\n  </div>\n</section>',
    }),
  },
  {
    id: 'placements',
    title: 'Nine places',
    note: 'A corner, the middle of an edge or the middle of the pane.',
    snippet: defineSnippet({
      id: 'fab-angular-placements',
      language: 'angular',
      label: 'Nine places',
      source:
        '<div slFab placement="bottom-center">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>New order</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'sizes',
    title: 'Three sizes',
    note: '40, 56 and 72 pixels, with a mark of 20, 24 and 32.',
    snippet: defineSnippet({
      id: 'fab-angular-sizes',
      language: 'angular',
      label: 'Three sizes',
      source:
        '<div slFab size="lg">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>New order</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'tones',
    title: 'Three tones',
    note: 'accent for the action of the screen, secondary and surface for a quieter one.',
    snippet: defineSnippet({
      id: 'fab-angular-tones',
      language: 'angular',
      label: 'Three tones',
      source:
        '<div slFab tone="surface">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="pencil"></svg></span>\n    </span>\n    <span slFabLabel>Compose</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'shapes',
    title: 'Two shapes',
    note: 'A circle that opens into a pill, and a square with soft corners.',
    snippet: defineSnippet({
      id: 'fab-angular-shapes',
      language: 'angular',
      label: 'Two shapes',
      source:
        '<div slFab shape="rounded">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>New order</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'states',
    title: 'Every state, seen and folded',
    note: 'At rest, waiting, drawing a progress and refusing the press.',
    snippet: defineSnippet({
      id: 'fab-angular-states',
      language: 'angular',
      label: 'Every state, seen and folded',
      source:
        '<div slFab>\n  <button slFabButton disabled>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="upload"></svg></span>\n    </span>\n    <span slFabLabel>Upload</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'links',
    title: 'Links',
    note: 'The button and each action may be a link, and the application’s router draws it.',
    snippet: defineSnippet({
      id: 'fab-angular-links',
      language: 'angular',
      label: 'Links',
      source:
        '<div slFab>\n  <a slFabButton routerLink="/orders/new">\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>New order</span>\n  </a>\n</div>',
    }),
  },
  {
    id: 'controlled',
    title: 'Opened by the application',
    note: 'The page says why the actions last opened or closed. Under a mouse they open on hover.',
    snippet: defineSnippet({
      id: 'fab-angular-controlled',
      language: 'angular',
      label: 'Opened by the application',
      source:
        '<div slFab openOnHover [(open)]="open" (openChangeRequest)="reason.set($event.reason)">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="plus"></svg></span>\n    </span>\n    <span slFabLabel>Receive</span>\n  </button>\n  <div slFabActions><!-- the actions --></div>\n</div>',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'Colors, corner, size and motion are custom properties of the root.',
    snippet: defineSnippet({
      id: 'fab-angular-custom',
      language: 'angular',
      label: 'The product’s own look',
      source:
        '<div slFab class="brand-fab">\n  <button slFabButton>\n    <span slFabIcon>\n      <span slIcon><svg slGlyph name="pencil"></svg></span>\n    </span>\n    <span slFabLabel>Sketch</span>\n  </button>\n</div>',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'Tone, shape and position from the defaults; the second button states a tone of its own.',
    snippet: defineSnippet({
      id: 'fab-angular-defaults',
      language: 'ts',
      label: 'Set once for the application',
      source:
        "export const appConfig = {\n  providers: [provideFabDefaults({ shape: 'rounded', tone: 'surface' })],\n};",
    }),
  },
];

const events: EventRow[] = [
  {
    name: 'openChange',
    payload: 'boolean',
    when: 'The write-back half of [(open)], once the actions open or close.',
  },
  {
    name: 'openChangeRequest',
    payload: 'ChangeRequest<boolean>',
    when: 'Before the actions open or close, with the reason: pointer, keyboard, select, escape, outsidePress, back, blur or programmatic. cancel() refuses the change.',
  },
  {
    name: 'placementChange',
    payload: 'FabPlacement',
    when: 'The write-back half of [(placement)], once a movable button takes another place.',
  },
  {
    name: 'placementChangeRequest',
    payload: 'ChangeRequest<FabPlacement>',
    when: 'Before a movable button takes another place, with the reason: pointer or keyboard. cancel() refuses it.',
  },
  { name: 'complete', payload: 'void', when: 'On slFabButton, once as progress reaches 100.' },
];

export const ANGULAR_FAB_DOCS = {
  fab: {
    imports,
    anatomy,
    scenes,
    events,
    api: apiRows([
      [
        'open',
        'model<boolean>',
        'false',
        'slFab',
        'Whether the actions are open. Two-way: bind [(open)] to a signal, or leave it unbound.',
      ],
      [
        'placement',
        'model<FabPlacement>',
        'bottom-end',
        'slFab',
        'Where the button stands: top, center or bottom, a dash, then start, center or end. Two-way: bind [(placement)] to keep the place of a movable button.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'slFab',
        '40, 56 or 72 pixels, with the mark, the label and the margins that go with it.',
      ],
      [
        'tone',
        "'accent' | 'secondary' | 'surface'",
        'accent',
        'slFab',
        'accent for the action of the screen; secondary and surface for a quieter one, such as a tool or the way back to the top.',
      ],
      [
        'shape',
        "'full' | 'rounded'",
        'full',
        'slFab',
        'full is a circle that opens into a pill; rounded a square with soft corners.',
      ],
      [
        'extended',
        "'auto' | boolean",
        'auto',
        'slFab',
        'auto shows the label at the top and folds it away while the reader scrolls down. true keeps it seen. false keeps it away, and a hint shows it on hover, on focus and after a long press.',
      ],
      [
        'position',
        "'fixed' | 'sticky'",
        'fixed',
        'slFab',
        'fixed is a place of the viewport wherever the button is written. sticky is a place of the pane it is written in, as a child of what scrolls.',
      ],
      [
        'hideOnScroll',
        'boolean',
        'false',
        'slFab',
        'The button leaves whole after 16 pixels of scroll down and is back after 16 up, or once the scroll rests. For a list whose last column is a control. Focus and open actions hold it.',
      ],
      [
        'revealDelay',
        'number',
        '600',
        'slFab',
        'How long the scroll rests before hideOnScroll brings the button back, in milliseconds.',
      ],
      [
        'visible',
        'boolean',
        'true',
        'slFab',
        'false takes the button away in motion, out of the tab order and out of the accessibility tree: while rows are selected, or a form is open.',
      ],
      [
        'movable',
        'boolean',
        'false',
        'slFab',
        'The reader drags the button to another of six places, or moves it with the arrow keys. It never leaves the screen nor stands under a header.',
      ],
      [
        'openOnHover',
        'boolean',
        'false',
        'slFab',
        'A mouse opens the actions by resting on the button. A finger and the keyboard still press.',
      ],
      [
        'haptics',
        'boolean',
        'true',
        'slFab',
        'A tick of 8 milliseconds as the actions open, a progress ends and a drag lands, where the platform vibrates.',
      ],
      [
        'scroller',
        'HTMLElement | ElementRef<HTMLElement>',
        'the nearest one',
        'slFab',
        'What the reader scrolls, where the button is not written inside it.',
      ],
      [
        'messages',
        'PartialMessages<FabMessages>',
        '—',
        'slFab',
        'Words laid over the catalog: backToTop, complete, loading and progress.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slFabButton',
        'Refuses the press and keeps the button focusable and read. On a link it also stops routerLink.',
      ],
      [
        'loading',
        'boolean',
        'false',
        'slFabButton',
        'The mark turns into the loader and the press is refused, for work with no measure.',
      ],
      [
        'progress',
        'number | null',
        '—',
        'slFabButton',
        'How much of the work is done, from 0 to 100, drawn on the outline while the mark stays. At 100 the outline closes, a check is shown for 1.8 seconds and the button is itself again. null draws none.',
      ],
      [
        'shortcut',
        'string',
        '—',
        'slFabButton',
        'A key such as "c" or "mod+k", shown in the hint and written to aria-keyshortcuts. The application listens for it.',
      ],
      [
        'tooltip',
        'boolean',
        'true',
        'slFabButton',
        'false leaves the hint to the application. The hint shows only while the label is not seen.',
      ],
      [
        'direction',
        "'up' | 'down' | 'start' | 'end'",
        'away from the edge',
        'slFabActions',
        'Where the actions open to. start and end draw a row, with each label over its icon.',
      ],
      [
        'closeOnSelect',
        'boolean',
        'true',
        'slFabActions',
        'false keeps the actions open after a press, for one that is pressed more than once.',
      ],
      [
        'scrim',
        'boolean',
        'false',
        'slFabActions',
        'Dims the page while the actions are open. A press on it closes them.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slFabAction',
        'Refuses the press and keeps the action reachable by the arrow keys.',
      ],
      [
        'threshold',
        'number',
        '120',
        'slFabBackToTop',
        'How far down the reader is before the button comes, in pixels.',
      ],
      [
        'aria-label',
        'string',
        'Back to top',
        'slFabBackToTop',
        'The name of the button, over the catalog’s.',
      ],
      [
        'count, max, shape, tone',
        'the inputs of slBadge',
        'danger, solid, sm',
        'slFabBadge',
        'Every input of slBadge. shape="dot" draws no value: its words are read and not seen.',
      ],
      [
        'variant, live, locale, showZero, id',
        'the inputs of slBadge',
        'solid, off',
        'slFabBadge',
        'The look, how a changed count is announced, the locale of the digits, whether 0 is drawn, and the id.',
      ],
    ]),
    composition: apiRows([
      [
        'slFabButton',
        'button | a',
        '—',
        'slFab',
        'The action, or what opens the actions written beside it. routerLink may stand on it.',
      ],
      [
        'slFabIcon, slFabLabel, slFabBadge',
        'span',
        '—',
        'slFabButton',
        'In this order, so the name reads label, count, unit. Another icon or another label written in them takes its place in motion.',
      ],
      [
        'slFabActions',
        'div',
        '—',
        'slFab',
        'Two to six slFabAction. A longer list is navigation and belongs to a drawer.',
      ],
      [
        'slFabAction',
        'button | a',
        '—',
        'slFabActions',
        'One action, with an slFabIcon and an slFabLabel. routerLink may stand on it.',
      ],
      [
        'slFabGroup',
        'div',
        '—',
        'slFab',
        'Two to five slFabButton on one surface. Name what they have in common with aria-label.',
      ],
      [
        'slFabBackToTop',
        'button',
        '—',
        'slFab',
        'Alone it stands in the corner; beside an slFabButton it stands over it. An slIcon written in it takes the place of the arrow.',
      ],
      [
        'provideFabDefaults',
        '(defaults) => Provider',
        '—',
        'the application',
        'Size, tone, shape, placement, position, extended, hideOnScroll and haptics for every button under it.',
      ],
      [
        'injectFabDefaults',
        '() => FabDefaults',
        '—',
        'the application',
        'What the buttons here start from. FAB_DEFAULTS is the token behind it and FAB_FALLBACK its values with no provider.',
      ],
      [
        'injectFabClearance',
        '() => Signal<number>',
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
      'A button with neither an slFabLabel nor an aria-label is reported in development.',
      'A badge is read after the label, with its unit as slVisuallyHidden content: "Review order 3 items".',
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
        id: 'fab-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="fab" data-part="root" data-placement="bottom-end">\n  <div data-part="stack">\n    <div data-part="actions" role="menu">\n      <button data-part="action" role="menuitem" type="button">\n        <span data-part="icon" aria-hidden="true"></span><span data-part="label">Order</span>\n      </button>\n    </div>\n    <button data-part="button" type="button" aria-haspopup="menu" aria-expanded="false">\n      <span data-part="icon" aria-hidden="true"></span><span data-part="label">Create</span>\n    </button>\n  </div>\n</div>',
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
