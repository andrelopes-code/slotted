import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';
import pageTokens from '@slotted/styles/page/tokens.json';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const REACT_PAGE_TOKENS = pageTokens.map((name) => ({
  name,
  purpose: 'Theme-owned Page decision',
}));

const imports: ReferenceImport = {
  source: "import { Page, PageBody, PageFooter, PageDefaultsProvider } from '@slotted/react/page';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'main, or div with landmark="none", or the element render returns',
    required: true,
    purpose:
      'The column of the screen, carrying data-ui="page", data-scroll, data-ground, data-width, data-fill and data-loading. Under scroll="ancestor" it is at least as tall as what scrolls it; under scroll="self" it is exactly as tall as its parent lets it be. It writes the ground and the sticky offsets its children read.',
  },
  {
    part: 'scroll',
    element: 'div',
    required: true,
    purpose:
      'The box the PageHeader and the body live in — under self, the scroller. It is the one element a page header may be a direct child of: a sticky element never leaves the box that contains it, which is why there is no header part.',
  },
  {
    part: 'body',
    element: 'div, or the element render returns',
    required: true,
    purpose:
      'The padded column: one Container at the page’s width and inset, one HeadingLevel deeper than the header, and aria-busy while loading. Under fill, from 600 pixels of the page’s width up, it stretches to what is left and the child inside it takes that height.',
  },
  {
    part: 'footer',
    element: 'footer, or the element render returns',
    required: false,
    purpose:
      'The bar for the actions that finish the task, passed through the footer prop so it sits outside the scroll part. In the flow and stuck to the bottom of the root, never fixed; named by the footer message; held through its exit by presence, with data-status for the stylesheet.',
  },
  {
    part: 'actions',
    element: 'div',
    required: false,
    purpose:
      'The row inside the footer’s container: the footer’s children, aligned to the end, wrapping when the width runs out.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One purchase order screen with every axis on it, driven by the controls below the canvas. Scroll the box: the header snaps, the sections pass, the footer waits at the bottom.',
    snippet: defineSnippet({
      id: 'page-react-playground',
      language: 'tsx',
      label: 'A page, its header, its body and its footer',
      source: `<Page footer={<PageFooter>…</PageFooter>}>
  <PageHeader>…</PageHeader>
  <PageBody>…</PageBody>
</Page>;`,
    }),
  },
  {
    id: 'width',
    title: 'The measure of the content',
    note: 'The four sizes are the Container’s own — measure for prose, content for a form, wide for an application screen, full for a table that needs every pixel — and the header, the body and the footer align to the same column. Below 600 pixels of the page’s own width, the compact size class, an inset above step 4 is held at step 4.',
    snippet: defineSnippet({
      id: 'page-react-width',
      language: 'tsx',
      label: 'One measure, three columns',
      source: `<Page inset={4} width="content">
  …
</Page>;`,
    }),
  },
  {
    id: 'scroll',
    title: 'Who scrolls',
    note: 'On the left the page is inside a box that scrolls, as inside a shell’s content column; on the right the page’s own scroll part scrolls and the footer sits below it, never over the last line. The header collapses the same way in both.',
    snippet: defineSnippet({
      id: 'page-react-scroll',
      language: 'tsx',
      label: 'The page as the scroller',
      source: `<Page scroll="self">…</Page>;`,
    }),
  },
  {
    id: 'fill',
    title: 'A body that fills',
    note: 'The body stops growing with its content and the two panes inside it take the rest of the height and scroll on their own, as a master–detail does. Nothing scrolls outside them, so a pane is what moves the header: scrolled down past 16 pixels it snaps the area shut, back at its top it opens it again, and the pill still folds it by hand. Only a principal scroller moves it — not a form control, and at least half the body’s height — so a textarea or a short scroll area in the body leaves the header alone. Below 600 pixels of the page’s width fill does not apply: the body grows with its content, the page scrolls, and the header scrolls away with it.',
    snippet: defineSnippet({
      id: 'page-react-fill',
      language: 'tsx',
      label: 'Two panes that scroll themselves',
      source: `<Page fill scroll="self">
  <PageHeader>…</PageHeader>
  <PageBody>
    <SplitView>…</SplitView>
  </PageBody>
</Page>;`,
    }),
  },
  {
    id: 'ground',
    title: 'The two grounds',
    note: 'sunken is the canvas of an application, where a section on a surface separates from the page; surface is a document page, where the content is the page and a rule separates. The header paints the surface on both.',
    snippet: defineSnippet({
      id: 'page-react-ground',
      language: 'tsx',
      label: 'A document page',
      source: `<Page ground="surface">…</Page>;`,
    }),
  },
  {
    id: 'footer',
    title: 'The footer comes and goes',
    note: 'Toggle the switch: the bar slides in from below and out again, held through its exit by presence. It is in the flow, so the last row scrolls up to it rather than under it, and a table’s sticky summary stops above it.',
    snippet: defineSnippet({
      id: 'page-react-footer',
      language: 'tsx',
      label: 'Mounted while it is passed',
      source: `<Page
  footer={
    dirty ? (
      <PageFooter>
        <Button variant="ghost">Discard</Button>
        <Button tone="accent">Save changes</Button>
      </PageFooter>
    ) : undefined
  }
>
  …
</Page>;`,
    }),
  },
  {
    id: 'loading',
    title: 'While the record arrives',
    note: 'The body carries aria-busy and shows the progress cursor; the header draws skeleton text and the body holds the placeholders of the families inside it, because each family draws its own.',
    snippet: defineSnippet({
      id: 'page-react-loading',
      language: 'tsx',
      label: 'The loading flag of a page',
      source: `<Page loading={order === undefined}>…</Page>;`,
    }),
  },
  {
    id: 'composition',
    title: 'A whole screen, and a page in a drawer',
    note: 'The full order: header, sticky sections, a table whose column header stops under the chrome, the footer. Then the same family inside a drawer, with landmark="none" because the document already has its main, scrolling inside the drawer’s own box.',
    snippet: defineSnippet({
      id: 'page-react-composition',
      language: 'tsx',
      label: 'A page that is not the document’s main',
      source: `<Page landmark="none" scroll="self" width="content">
  <PageHeader level="2" size="sm">
    …
  </PageHeader>
  <PageBody>…</PageBody>
</Page>;`,
    }),
  },
  {
    id: 'defaults',
    title: 'Setting it once, and reaching past it',
    note: 'The provider carries width, inset, scroll, ground and landmark for every page under it; render makes the root an article; ref reaches the element.',
    snippet: defineSnippet({
      id: 'page-react-defaults',
      language: 'tsx',
      label: 'Five decisions, taken once',
      source: `<PageDefaultsProvider ground="surface" width="content">
  <Page>…</Page>
</PageDefaultsProvider>;`,
    }),
  },
  {
    id: 'accessibility',
    title: 'The landmarks a reader walks',
    note: 'One main per document — the page — with the header inside it and the footer named; a section with a heading is a region named by it; the outline goes h1, h2, h3 without a skip. Walk the landmark list and the heading list of this screen.',
    snippet: defineSnippet({
      id: 'page-react-accessibility',
      language: 'tsx',
      label: 'The outline the page steps',
      source: `<Page>
  <PageHeader>
    <PageHeaderHeading>…</PageHeaderHeading>
  </PageHeader>
  <PageBody>
    <Section>
      <SectionHeading>…</SectionHeading>
    </Section>
  </PageBody>
</Page>;`,
    }),
  },
];

const events: EventRow[] = [];

export const REACT_PAGE_DOCS = {
  page: {
    imports,
    anatomy,
    scenes,
    events,
    api: apiRows([
      [
        'width',
        "'measure' | 'content' | 'wide' | 'full' | 'bleed'",
        'wide',
        'Page, PageDefaultsProvider',
        'The measure of the content column: the Container’s own sizes, handed to the container the body renders and read by the header and the footer through usePage()',
      ],
      [
        'inset',
        '0 to 12',
        '6',
        'Page, PageDefaultsProvider',
        'The inset of the column from the edge of the page, as a step on the space scale — the Container’s own. Held at 4 below 600 pixels of the page’s width',
      ],
      [
        'scroll',
        "'ancestor' | 'self'",
        'ancestor',
        'Page, PageDefaultsProvider',
        'Who scrolls. ancestor makes the page at least as tall as what scrolls it and sticks the footer to the root’s bottom; self makes the scroll part the scroller and puts the footer below it',
      ],
      [
        'fill',
        'boolean',
        'false',
        'Page',
        'The body stops growing with its content and its child stretches to what is left, for a master–detail, a splitter or a canvas that scroll their own panes. The body’s principal scroller snaps the header’s area. From 600 pixels of the page’s width up; below it the page scrolls as without fill',
      ],
      [
        'flow',
        "'blocks' | 'none'",
        'blocks',
        'PageBody',
        'blocks stacks what is written in the body at --slotted-page-block-gap, and a section without a surface at --slotted-page-section-gap, both a step smaller below 600 pixels of the page’s width; none leaves a body that is not a list of blocks (a workspace, a split) to its own layout',
      ],
      [
        'usePageSizeClass',
        '() => SizeClass',
        '—',
        'inside a page',
        'The size class to compose by from the page’s own width: compact under 600 pixels, medium under 1024, expanded from there, the thresholds of the page’s container queries, so code that chooses what to render agrees with the stylesheet inside a split view. Outside a page, until the page reports a size and while that size is 0, it reads the viewport',
      ],
      [
        'ground',
        "'sunken' | 'surface'",
        'sunken',
        'Page, PageDefaultsProvider',
        'The canvas of an application, or the plain surface of a document. Written as --slotted-page-ground for a sticky section header to paint',
      ],
      [
        'landmark',
        "'main' | 'none'",
        'main',
        'Page, PageDefaultsProvider',
        'Whether the root is the document’s main. none renders a div, for a page inside a drawer, a dialog or a detail pane where the document already has one',
      ],
      [
        'loading',
        'boolean',
        'false',
        'Page',
        'The body carries aria-busy and the root data-loading. Each family inside draws its own placeholder',
      ],
      [
        'footer',
        'ReactNode',
        '—',
        'Page',
        'A PageFooter, passed as a prop so it sits outside the scroll part. Mounted while it is passed and held through its exit',
      ],
      [
        'messages',
        'Partial<PageMessages>',
        '—',
        'Page',
        'Words laid over the language in force: the accessible name of the footer (footer). An aria-label written on PageFooter itself still wins',
      ],
    ]),
    composition: apiRows([
      [
        'render',
        '(props) => ReactNode',
        '—',
        'Page, PageBody, PageFooter',
        'Substitutes the root, the body or the footer and hands it every attribute. The scroll part is fixed, because it is the scroller and trading it would trade the overflow',
      ],
      [
        'ref',
        'Ref<HTMLElement>',
        '—',
        'Page, PageBody, PageFooter',
        'Reaches the element itself. Under scroll="self" the scroller is the scroll part inside it: root.querySelector("[data-part=scroll]")',
      ],
      [
        'usePage()',
        '() => PageContextValue | undefined',
        '—',
        'inside Page',
        'What the header and the footer read: width, inset, scroll, ground, loading and the translator t. Undefined outside a page, so a header standing alone is complete',
      ],
      [
        'PageDefaultsProvider',
        '{ width, inset, scroll, ground, landmark }',
        '—',
        'a subtree',
        'The five decisions an application takes once. A page that states any of them itself still wins',
      ],
      [
        '--slotted-page-gap, --slotted-page-section-space',
        'runtime properties on the body',
        '—',
        'a stack of blocks deeper in the page: a tab panel, a column beside an aside',
        'The distances between two blocks and above a section without a surface, as the page resolves them, the compact step below 600 pixels included: gap: var(--slotted-page-gap) stacks blocks as the body stacks its own',
      ],
      [
        '--slotted-page-sticky-top, --slotted-page-sticky-bottom, --slotted-page-scrollport-block-size',
        'runtime properties on the scroller',
        '—',
        'every family under the page, and the consumer’s own sticky elements inside it',
        'The height of the chrome that stays at the top, written by the header, of the footer, and of the scroller itself, written by the page. A section’s sticky header reads the first; a table with stickyTo="page" reads both through the bridge the page writes on its root. A consumer’s own position: sticky element reads the first as well: inset-block-start: calc(var(--slotted-page-sticky-top, 0px) + gap) stops it under the chrome instead of behind the stuck header, and max-block-size: calc(var(--slotted-page-scrollport-block-size, 100dvh) - var(--slotted-page-sticky-top, 0px) - var(--slotted-page-sticky-bottom, 0px) - 2 * gap) bounds one that may be taller than the scroller. The third is the scroller’s visible height, written by the page; under an inset canvas the scroller is shorter than the viewport',
      ],
    ]),
    accessibility: [
      'The practice is the WAI-ARIA APG’s Landmark Regions (w3.org/WAI/ARIA/apg/practices/landmark-regions/): each page should have one main landmark, and the page is it. landmark="none" is for the page that is not the document’s — inside a drawer, a dialog or the detail pane of a master–detail layout — and it renders a div so the document keeps one main.',
      'The footer is a footer element inside main, which is not a contentinfo landmark, so it is named: the catalog’s footer message by default, an aria-label the consumer writes otherwise. A reader walking the page’s controls finds “Page actions” before the buttons in it.',
      'Content outside PageBody receives no inset: the inset lives on the body, so content written straight into Page is drawn against the viewport edges. In development, Page warns once when it holds content and no PageBody.',
      'The outline is typography’s. The body is one HeadingLevel deeper than the header, so a Section written directly in it takes h2 under the header’s h1, and a section inside that takes h3 — without either family reading the other, and without a skip the HTML Standard forbids.',
      'The body carries aria-busy while loading, which is what tells a screen reader the region is not ready. The page draws no placeholder: the header draws skeleton text of the title’s own width, and each family inside draws its own.',
      'Scrolling is the platform’s. The page never writes a scroll position, and under scroll="self" the scroll part is an ordinary scrolling box a keyboard reaches with the arrow keys once something inside it has focus.',
    ],
    snippets: [
      defineSnippet({
        id: 'page-react-dom',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source: `<main data-ui="page" data-part="root" data-scroll="ancestor" data-ground="sunken" data-width="wide">
  <div data-part="scroll">
    <header data-ui="page-header">…</header>
    <div data-part="body">
      <div data-ui="container" data-size="wide" data-inset="6">
        …
      </div>
    </div>
  </div>
  <footer data-part="footer" aria-label="Page actions" data-status="open">
    <div data-ui="container" data-size="wide" data-inset="6">
      <div data-part="actions">…</div>
    </div>
  </footer>
</main>;`,
      }),
      defineSnippet({
        id: 'page-sticky-offset',
        language: 'css',
        label: 'A consumer’s own sticky element under the page’s chrome',
        source: `.order-summary {
  position: sticky;
  inset-block-start: calc(var(--slotted-page-sticky-top, 0px) + var(--slotted-space-4));
  max-block-size: calc(
    var(--slotted-page-scrollport-block-size, 100dvh) - var(--slotted-page-sticky-top, 0px) -
      var(--slotted-page-sticky-bottom, 0px) - 2 * var(--slotted-space-4)
  );
  overflow-y: auto;
}`,
      }),
      defineSnippet({
        id: 'page-theming',
        language: 'css',
        label: 'Retuning the family for an application',
        source: `[data-ui='page'] {
  --slotted-page-background-sunken: var(--slotted-surface-sunken);
  --slotted-page-padding-block: var(--slotted-space-9);
  --slotted-page-footer-padding-block: var(--slotted-space-5);
}`,
      }),
    ],
  },
} as const;
