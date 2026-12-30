# Changelog

Every release of the six `@slotted/*` packages, newest first, at one shared version. `pnpm release` writes each entry from the commit subjects since the previous `v*` tag. The `0.x` line changes its public API between beta releases without deprecation.

## 0.1.0-beta.54 — 2026-12-30

- test(toast): the two-way binding starts from a complete message
- docs: security and compatibility, and what loads a heavy component with its screen
- build(deps): fixed versions of the build tools that have one
- ci(release): a tarball is held against the repository before npm receives it
- fix(agent-docs): skills link and instructions write replace only what they wrote
- fix(theme): a value that would end its own rule is refused
- feat(react)!: every entry is a client module, and the package ships no demo
- fix(angular): the components write no style attribute, so a strict policy refuses nothing
- feat(angular)!: every request of a controllable state is named after it, as openChangeRequest
- feat(angular)!: closeOnOutsidePress of a popover takes a function, as in React
- feat(calendar)!: the view, the open panel and the open field ask before they change
- fix(prompt-composer): the microphone causes no hydration error
- fix(tour): the tour is drawn under StrictMode
- fix(toast): a list present at mount is announced and expires
- fix(presence): a server reports no transition as complete
- fix(dismissable-layer): the page stays inert while one modal is open, whatever closes first
- fix(tags-input)!: ten thousand pasted tags are read in one pass
- fix(recurrence): a month written twice repeats no date
- fix(filter): a broken character, a deep group and a prototype name are read safely
- fix(inline-edit)!: the field waits for its save, and a failed save reaches the application
- fix(wizard): a late save never brings back a draft that was submitted
- fix(number-field): a group separator out of place is refused
- fix(form): every control counts as changed when a person changes it
- fix(session-timeout)!: an expired session stays expired, on a channel the application names
- fix(data-grid): rows of one source are never shown under another
- fix(state): a saved view follows its key, another tab and a newer version
- fix(chart): marks, bubbles and sparklines read any number of points
- fix(grid): a cell of a CSV file never begins a formula
- fix(mentions): text full of unclosed mentions is read in one pass
- fix(code): the line ranges of a fence cost no more than its lines
- fix(markdown): hostile text is read in linear time, and nesting has a limit
- fix(media-viewer): a PDF is framed only from an address that runs no script
- fix(upload): a file whose document runs a script never opens in the page's origin
- fix(docs): reference tables keep a readable column and text size

## 0.1.0-beta.53 — 2026-12-30

- docs: the README and the home page link the public demo
- feat(docs): the foundation pages are served as Markdown and listed in llms.txt
- feat(mentions): commands behind a slash

## 0.1.0-beta.52 — 2026-12-30

- test(description-list): the ink of a word is not read from the live region
- test(event-calendar): an engine that makes no box after the cut passes
- docs(evals): the agent material since beta 51
- docs(form): the button shows the wait of a submit, not the form
- fix(mentions): a sent message leaves no tint over the empty field
- fix(angular): aria-labelledby on a control names the element that takes focus
- fix(page-header): no rule for a narrow header that never applied
- fix(tabs): the marker follows a page whose direction flips
- fix(list-item): the ring of a row follows the corners of a framed list
- fix(angular)!: a two-way binding writes the value, not the request
- feat(state): createControllable tells the value nobody refused
- docs(agent-docs): which family takes, cuts and shows a picture or a file
- docs(image-cropper): fourteen examples in both frameworks and the page
- feat(angular): slImageCropper, with its zoom, its ruler, its previews and the file it saves
- feat(react): ImageCropper, with its zoom, its ruler, its previews and the file it saves
- feat(image-cropper): the sheet, its tokens and the glyph of a mirror
- feat(image-cropper): the contract, the catalog words and the engine of a crop
- fix(agent-docs): the design system's sheet leaves out the scheme no artboard states
- build(deps): one catalog of versions, brought up to date
- ci(release): the job that publishes runs no dependency code
- fix(angular): the manifest names every package the bundle imports
- fix(angular): what the application writes on a host is kept, static or bound
- fix(react)!: a disabled written on a part turns that part off
- fix(react): the id written on a part is the one the others point at
- fix(angular): a bound or translated name reaches the reader in every family
- feat(angular): what the application writes on a host, told from what a component writes
- fix(tree): the name goes to the tree alone in React
- fix(react)!: the root entry loads without the optional peers
- docs(process): a public change lists everything it brings, and its checks take seconds
- test(agent-docs): the suite reads the docs the package build wrote
- docs(agent-docs): where the action of a screen goes
- docs(fab): twenty-six examples in both frameworks and the page
- feat(angular): slFab, with its actions, its group and the way back to the top
- feat(react): Fab, with its actions, its group and the way back to the top
- feat(fab): the sheet
- feat(fab): the contract, the catalog words and the engine of a floating button
- fix(agent-docs): the design system's sheet leaves out the fallbacks its schemes make dead
- fix(toast): a bottom region stands above the application's tab bar
- fix(list-item): the controls beside an inset row end on the edge of its text
- test(styles): the sheets of switch and message as their last fixes left them
- fix(list-item): its rule no longer empties the rule of other families
- fix(switch, radio-group): a control with no text keeps no gap beside it
- docs(agent-docs): every export and every prop says what it is for
- fix(angular): entity-picker submits under its name, and tree reads its typeahead timeout
- fix(switch): the Angular switch takes a bound aria-label
- fix(tooltip): the trigger keeps the name and the description its page wrote
- fix(progress-indicator): Firefox draws the strokes and Safari draws the whole wave
- docs(agent-surface): a public change is done when the shipped docs name it and say when to use it
- feat(agent-docs): the shipped docs name every public capability
- docs(agent-docs): a swipe repeats the row's menu, and a phone's destinations are a tab bar
- fix(agent-docs): the design system's sheet leaves out the fallbacks its theme makes dead
- docs(list-item): six swipe examples in both frameworks and their sections
- feat(angular): slListItemSwipe and slListItemSwipeAction
- feat(react): ListItemSwipe and ListItemSwipeAction
- feat(styles): the swipe actions of a list item
- feat(list-item): the contract and the engine of a swipe on a row
- docs(triage): a verdict comes before any design or fix of an issue
- fix(stat-card): a panel lead without a value draws no trend
- docs(tab-bar): fourteen examples in both frameworks and the page
- feat(angular): slTabBar, with its last item and the sheet it opens
- feat(react): TabBar, with its last item and the sheet it opens
- feat(tab-bar): the sheet, a row for it in the app shell and a dot size for the badge
- feat(tab-bar): the contract, the catalog words and the engine of a bottom bar
- fix(drawer): an eager Angular drawer renders on the server without a portal
- fix(page-header): an elastic header stands on whole pixels of the screen
- fix(page-header): the area's overflow turns on the motion scale's instant step
- fix(theme): the hook index names the parts of the elastic page header
- fix(page-header): file the elastic header's measured values as runtime properties
- docs(page-header): a header that steps aside, as a list and as a record
- feat(angular): slPageHeader takes elastic, and an slPageHeaderSearch row
- feat(react): PageHeader takes elastic, and a PageHeaderSearch row
- feat(page-header): the contract and the sheet of an elastic header
- feat(core): the sticky header slides away with the scroll and folds in one motion
- feat(core): scroll-direction, one reading of which way a scroller moves

### Guidelines

- Added: LP-18, SC-08

## 0.1.0-beta.51 — 2026-12-28

- fix(typography): a text cut to two lines or more wraps under nowrap
- fix(lists): the arrows pass through a mouse that rests on the list
- test(sheet): a test waits for the state of an animation, not for its promise
- ci: the agent docs are verified after the Angular package is built
- test(tour): the opening is told by its order, not by a clock
- fix(toast): a message is announced when its words are those of the last one
- fix(theme): the hook index names the text part
- test(drawer): the loading route outlasts a traversal on a busy machine
- docs(evals): the theme's own tokens and the hidden state, evaluated
- docs(drawer): a sheet under scrimFrom may not follow the finger on iOS
- fix(agent-docs): the design system's sheet is within the 2 MiB of its type
- fix(dialog): a message over a modal layer is in WebKit's accessibility tree
- fix(dismissable-layer): a router in Chrome 125 does not hear a layer's own traversal
- fix(sheet): the layer of a sheet that dims the page takes the touches
- fix(select): a clamped text is as tall as its lines in every engine
- fix(angular): mentions, phone-field and scroll-wheel carry their styles
- fix(docs): Angular examples export the component they draw
- fix(rolling-number): the package builds its declarations again
- fix(toast): a message over a modal layer is pressed, reached and announced
- fix(dismissable-layer): the page does not hear a layer give its entry back
- feat(theme): tokens of the product's own, by scheme
- feat(theme): a rule selects [hidden] on a part that leaves
- fix(sheet): what the keys reach stands between the header and the footer
- fix(sheet): content that fits the screen again puts the sheet back on its foot
- fix(sheet): a content sheet counts the margins of its parts
- fix(positioner): alignOffset is inward from the edge the layer lands on
- feat(stat-card): tokens state a figure in attention in ink alone
- fix(typography): one truncated line keeps its text box and its letters
- fix(text-field): a button that leaves the field fades where it stands
- fix(data-grid): the ring of a corner cell follows the frame
- fix(table): the name of an end-aligned column ends where its values end
- fix(badge): a count of one figure is a circle at every size and density
- fix(badge): the anchor places the badge and never its host
- chore(theme): regenerate the contract and the hooks for the families added since beta.50
- docs(inline-edit): page, sections and examples in both frameworks
- feat(angular): sl-inline-edit with an slInlineEditEditor template
- feat(react): InlineEdit over the consumer's own control
- feat(styles): inline-edit preview, editor and tray
- feat(core): inline-edit keys, focus and save wiring, and catalog words
- feat(contracts): inline-edit contract, parts and scenarios
- fix(styles): keep the prompt composer input rules addressable beside the mentions-wrapped input
- fix(mentions): write example names, queries and fixtures in en-US
- docs(mentions): page, sections and examples in both frameworks
- feat(angular): sl-mentions over slTextarea and slPromptComposerInput
- feat(react): Mentions over Textarea and PromptComposerInput
- feat(styles): mentions highlight layer, caret list, rows, wait and status
- fix(styles): prompt composer input rules reach an input wrapped by mentions
- feat(core): caret-rect and the mentions controller with value markup, query, filter and messages
- feat(contracts): mentions contract, parts and scenarios
- chore(contracts): shorten five catalog summaries to keep the agent index under 8 KB
- docs(phone-field): page, sections and examples in both frameworks
- feat(angular): sl-phone-field with country select, paste detection and E.164 value
- feat(react): PhoneField with country select, paste detection and E.164 value
- feat(styles): phone-field country segment, flags and list rows
- feat(contracts): phone-field contract, parts and scenarios
- feat(core): phone numbers in E.164 with country detection and phone-field messages
- docs(text-field): mask sections and examples in both frameworks
- feat(angular): text-field mask, guide and raw or formatted value
- feat(react): text-field mask, guide and raw or formatted value
- feat(styles): text-field mask guide
- feat(contracts): text-field mask capability, guide part and scenario
- feat(core): mask engine on Maskito, Brazilian and card presets, check digits, guide
- fix(agent-docs): name the example behind an error in its type-check shim
- docs(scroll-wheel): page and examples in both frameworks
- feat(angular): scroll wheel binding, reference page and tests
- feat(react): scroll wheel binding, reference page and tests
- feat(styles): scroll-wheel stylesheet, drum, touch rules and harness
- feat(contracts): scroll-wheel contract and test
- feat(core): scroll wheel arithmetic, settle and column controller
- docs(date-picker): a set of dates and a limit on the set, in both frameworks
- feat(angular): date picker sets as chips, typed dates, limit and announcements
- feat(react): date picker sets as chips, typed dates, limit and announcements
- feat(styles): chip lane in the date picker field, with harness scene
- feat(contracts): multiple scenario, tags part and set rules for date picker
- feat(date): chip day words, set changes and limit for a set of dates, with catalog words
- feat(react): week, quarter and year granularity in calendar, date field, date picker and date range picker
- docs(date-picker): week, quarter and fiscal-year examples, and runs of weeks and quarters, in both frameworks
- feat(angular): week, quarter and year granularity in calendar, date field, date picker and date range picker
- feat(styles): quarter grid, period states and period field prefixes, with harness scenes
- feat(contracts): granularity axis and periods scenario for calendar, date field, date picker and date range picker
- feat(date): week, quarter and year periods in core: values, week rules, period fields, range counts and panel words
- docs(form): unsaved changes section with leave examples in both frameworks
- feat(form): Angular leave dialog and canLeaveForm route guard
- feat(form): React leave dialog, router blocker and onDirtyChange
- feat(form): leave dialog stylesheet, tokens and harness scenes
- feat(form): leave guard in core, change list and leave catalog
- docs(session-timeout): documentation page and examples in both frameworks
- feat(session-timeout): Angular binding, session directive, parts and reference page
- feat(session-timeout): React binding, parts, hook and reference page
- feat(session-timeout): dial stylesheet, tokens and harness fragment
- feat(session-timeout): contract, core session watch, dial geometry and catalog
- docs(timer): documentation page and examples in both frameworks
- feat(timer): Angular binding and reference page
- feat(timer): React binding, reference page and alignment test
- feat(timer): stylesheet, tokens and harness fragment
- feat(timer): contract, core reading and catalog
- fix(tracker): write the locale examples' own text from Intl, not by hand
- docs(tracker): documentation page and examples in both frameworks
- feat(tracker): Angular binding and reference page
- feat(tracker): React binding, reference page and alignment test
- feat(tracker): stylesheet, tokens and harness fragment
- feat(tracker): contract, grouping core and catalog words
- docs(sensitive): documentation page and examples in both frameworks
- feat(sensitive): Angular binding and reference page
- feat(sensitive): React binding, reference page and baseline alignment test
- feat(sensitive): mosaic stylesheet, tokens and harness fragment
- feat(sensitive): contract, mosaic offset and catalog words
- docs(rolling-number): documentation page and examples in both frameworks
- feat(rolling-number): Angular binding and reference page
- feat(rolling-number): React binding, reference page and baseline alignment test
- feat(rolling-number): stylesheet, tokens and harness fragment
- feat(rolling-number): contract and core columns and roll
- test(relative-time): mark the expectations written in pt-BR
- docs(relative-time): documentation page and examples in both frameworks
- feat(relative-time): Angular binding and reference page
- feat(relative-time): React binding, reference page and baseline alignment test
- feat(relative-time): stylesheet, tokens and harness fragment
- feat(relative-time): contract, core formatting and the page's shared clock
- docs(amount): documentation page and examples in both frameworks
- feat(amount): Angular binding and reference page
- feat(amount): React binding, reference page and baseline alignment test
- feat(amount): stylesheet, tokens and harness fragment
- feat(amount): contract and core formatting of a sum of money

## 0.1.0-beta.50 — 2026-12-04

- fix(entity-picker): an option two answers show keeps its node
- feat(stat-card): tokens set the unit of a panel row's value
- fix(data-grid): a revealed column menu stands on the header's ground
- fix: nested defaults inherit in Angular, and the docs teach one stylesheet import

## 0.1.0-beta.49 — 2026-12-03

- test(sheet): the exit after a release is read from its first frame
- fix(entity-picker): the keys typed in the task of the text wait for its answer
- docs(site): the getting-started pages cover installation, setup, language, theming, styling and agents
- feat(tabs): a horizontal swipe on a panel selects the adjacent tab
- fix(sheet): the panel keeps its place through a viewport the keyboard resizes
- fix(entity-picker): the arrows and Enter wait for the answer to the query in the field
- fix(dismissable-layer): the click of the tap that opened a layer does not close it
- fix(list-item): the label and the meta line stay together in a row taller than both
- fix(stat-card): a lead without a delta keeps the lead's layout in the panel form
- fix(sheet): a stuck group label passes under the sheet's header
- fix(sheet): --slotted-sheet-head is the header's drawn height, rounded down
- feat(agent-docs): the design system book ends with how a design canvas consumes it
- fix(docs): the Customize button's bubbles drift without end in the built site

## 0.1.0-beta.48 — 2026-12-03

- fix(docs): the navigation drawer shows the GitHub mark, not the word
- feat(docs): the appearance inspector opens as a bottom sheet on a phone
- fix(styles): the tree guide draws one line per level at a fractional scale
- ci: publish the documentation site without a release, refused while packages or contracts differ from the last tag
- chore(component): the skill runs in rounds and hands the gate over as links the reviewer opens

## 0.1.0-beta.47 — 2026-12-03

- fix(scripts): the release and layer checks no longer read the removed demos
- chore: remove the demos and the reui skill, and the references to them
- test(filter-bar): the Angular sheet specs wait for each sheet to stand still before a press
- test(react): gesture and travel tests run one file at a time, after the rest of the browser suite
- test(sheet): a sheet is at rest once its opening travel has ended, and a capture waits for the faces it draws with
- perf(sheet): the first opening of a sheet reads no scroll, and forces no layout in the commit that mounts it
- fix(menu): Escape closes only the topmost submenu after its parents render again
- fix(ci): regenerate the theme sources, wait for each sheet to stand still before a press in its tests, and name a hub in en-US
- docs(evals): SC-07 meets the thresholds in both bindings
- feat(sheet): phone sheets for the list families, each presentation configurable
- feat(docs): the documentation navigation is a tree, one branch per group, the current page's group open
- feat(toast): a phone toast that follows the hand, and messages that move in one motion
- build: check:affected runs the tests of the changed families; the whole suite is CI's
- perf(docs): read each contract once per build and parse each fixture once
- feat(sheet): phone sheets for dialog, popover and the pickers, on one scroll and a close that never blinks
- feat(docs): a Copy page split button in the component page header
- fix(core): a layer opened over a modal is reachable inside a container the modal made inert
- test(angular): the sheet's behaviour presses a row and an option once each sheet stands still
- test(filter-bar): the sheet's acceptance reads its faces from disk in both frameworks
- fix(filter-bar): the sheet's chevron and check at 16px, and the editor on the body's inset
- chore(demo): move Nexora to the current packages, and inject before await in its guards
- docs(filter-bar): the sheet presentation, its own screen and its waiting states
- feat(angular): slFilterBar presentation="sheet", in parity with React
- feat(react): FilterBar presentation="sheet", one row per field on a phone
- feat(i18n): the filter bar sheet's words, in en-US and pt-BR
- feat(styles): the filter bar sheet's rows, options, headings and range
- feat(core): the filter sheet model, one row per field over a filter group
- test(react): read an alignment again when its capture holds no ink
- ci: install Chromium for the Angular job
- fix(select): the chosen band of a multiple list is one line from the open
- feat(list-item): a meta line across the row, shared columns and a reserved actions column
- fix(collapsible): plain sets its panel content on the column's edges
- fix(angular): a consumer's preventDefault() refuses a family control's click
- fix(filter-bar): a narrow rule's summary fills the card's header, under its remove control
- fix(filter-bar): the builder, the rule popover and their footers take the bar's size
- fix(multi-select): a touch opens the list without the keyboard, and a choice moves no option
- build(react): the login CSS budget counts the shared bottom sheet
- feat(drawer): a way back before the title, and the sheet's own footer documented
- refactor(core): the sheet controller as a class of named steps
- fix(sheet): a family's open translate no longer carries the scrim away with the panel
- feat(sheet): one bottom sheet for Drawer, Popover, Menu, Select and the pickers
- fix(drawer): a bottom sheet released past the threshold leaves in the exit tokens
- test(react): empty the live announcer after each test
- fix(docs): keep an example's sticky regions below the docs header
- ci: run the docs parity beside the site build, install Chromium without apt
- feat(docs): the appearance inspector chooses how a focused field draws its ring
- test(docs): parse each built page once in page-sections
- ci: run check:full as six parallel jobs

### Guidelines

- Added: SC-07

## 0.1.0-beta.46 — 2026-12-01

- test(drawer): tell the slide tokens from their fallbacks by a margin no busy machine's frames close
- chore(theme): regenerate the public hooks for the notice parts, data-form and data-narrow-order
- test(drawer, switch, upload): wait for the event each assertion reads, not for the clock
- fix(dashboard-grid): a grid in the order of its children keeps that order from its first frame, and stores an unnamed widget only while hidden
- docs(guidelines): a record's figures and an overview's are one panel on a phone
- feat(stat-card): StatCardGroup draws a page's figures as one panel in the compact size class
- feat(page-header): a notice for what waits on the record, and the narrow form documented
- fix(page-header): a narrow header keeps its visual, title and actions on one row
- feat(stat-card): StatDelta draws a card's delta where no card is
- feat(chart): actionsPlacement gives the header's actions a row of their own
- test(theme): the proof snapshot carries the coarse sides of md and lg controls
- feat(dashboard-grid): narrowOrder flows the narrow classes in the order of the children
- fix(theme): md and lg controls widen their sides with the height a coarse pointer raises
- fix(dashboard-grid): the edit status names only the gestures the grid offers
- docs: serve the site at the root of slotted.andrelops.com.br
- fix(popover, menu, select, picker-panel): a touch on a sheet's body pulls it down, as on the drawer's sheet
- fix(chart): the header's controls keep their fine-pointer height on a coarse pointer

## 0.1.0-beta.45 — 2026-12-01

- fix(stat-card): a part its status hides is not drawn
- fix(dashboard-grid): the widget styles its own parts, not those of a family it holds

## 0.1.0-beta.44 — 2026-12-01

- test(card): read a frame's edge on its ::after, where collapsible, accordion and toolbar draw it
- fix(docs): each type in the appearance inspector draws its own web face on every machine
- fix(drawer): what scrolls in an overlay drawer stays under its header, grip and footer
- fix(styles): a family's layers stay inside it, and a container holds no fixed descendant
- fix(docs): the header fits a phone, and no page scrolls sideways
- test(drawer): the header's actions center on the title in every face
- fix(button, toggle, toggle-group, segmented-control): a small control's reach never takes a press inside its neighbour
- feat(docs): the appearance inspector is a Slotted drawer, and the site defaults to teal on black with 8px corners
- fix(drawer): header actions take the close button's box and center on the title's line
- fix(button, toggle, segmented-control): a small control keeps its height on a coarse pointer
- feat(popover): a sheet closes from a footer, not from its header
- test(collapsible): write the hit-edge marker with setAttribute, for the index-signature rule
- feat(drawer): a bottom sheet closes from a footer, not from its header
- fix(drawer): an overlay bottom sheet draws its grip without a DrawerResizer
- fix(filter-bar): the builder's match sentence stands above a full-width control in the sheet
- fix(calendar): in a bottom sheet the grid takes the sheet's width, centred
- fix(collapsible): the framed edge stays under a sticky header of its container
- fix: annotate story reference helpers, and clear the typecheck and i18n gates
- fix(skeleton): a text placeholder over bare words paints the cap-tall bar
- fix(dashboard-grid): false, null and an empty string draw no help, description, actions or footer
- fix(styles): keep the cascade when a minifier wraps selector lists in :is()
- fix(app-shell): the space under nav-pinned stays while nav-body scrolls
- fix(card): header actions overhang the title line instead of growing the header
- fix(command-palette): keep a step of air around the close of a full-screen header
- feat(theme): fine control heights and a spring easing, read by list-item and carousel
- docs(feedback): record the button, toolbar, alignment, toast, palette, shell, tabs, stepper, sheet, menu and panel defects fixed after beta 43
- feat(docs): appearance inspector in the header, and examples on the toolbar and navigation defaults
- fix: trim text to its capitals beside marks, toolbar defaults, and layer, palette and sheet defects
- fix: page header steady inside tabs and on one title-row axis, divider labels on their capitals
- fix: overlay, menu, card and tab alignment, amber warning ramp, pointer-following layers, and room-based app-shell pane
- docs(feedback): record the message and progress-indicator defects fixed after beta 43
- fix: center bubble words on their capitals, cut edge bars to rounded boxes, and square the loader in square themes
- fix(spinner): move the ring on the compositor alone, so it holds still under load
- fix(checkbox): set the hidden-label halo inside its rule, not inside the comment below it
- docs(feedback): record the badge, grid, list, drawer, calendar, filter, kbd, skeleton and message defects fixed after beta 43
- fix: keep row labels and grips clear of the content, draw read as a shape, and hydrate ranges the same
- docs(feedback): record the scroller, overlay, table, saved-views, progress, skeleton, toast, notification, status, tag and import-export defects fixed after beta 43
- fix: keep a scroller from growing, center more text on its capitals, and finish the waits and the status marks
- docs(feedback): record the alignment, radius, focus and cursor defects fixed after beta 43
- fix: center headers on their capitals, cap growing frames, and keep the page still when a time panel opens
- docs(feedback): record the field, grid, picker and chip defects fixed in beta 43
- fix: center control text on its capitals, steady the choice grids, and rebuild the color picker row
- feat(docs): a centered home and a new header, on a palette of the site's own

## 0.1.0-beta.43 — 2026-11-29

- docs(examples): the Angular growing example is one component, and a customer is named in plain letters
- docs(wizard): the page of the family, with 12 examples in both frameworks
- fix(wizard): the steps name the form while it is drawn, Angular's optional tag is whole, and a destroyed wizard restores nothing
- fix(stepper): what a step's trigger controls is named on the trigger, in both bindings
- docs(tour): the page of the family, with 12 examples in both frameworks
- docs(notification-center): the page of the family, with 12 examples in both frameworks
- docs(import-export-center): the first section names the application's store
- docs(import-export-center): the page of the family, with 12 examples in both frameworks
- fix(import-export-center): the views name what stands in the list's place, and Angular draws tools only when needed
- fix(import-export-center): the React job's bar is named by its own label, and its time left is in the server render
- fix(import-export-center): a collapsed details toggle names no details
- docs(entity-picker): the page of the family, with 12 examples in both frameworks
- fix(entity-picker): a React single value whose record the page holds is settled in a server render
- docs(cascader): the page of the family, with 12 examples in both frameworks
- fix(cascader): the Angular cascader draws its root, arrow and tag row as React does
- docs(prompt-composer): the page of the family, with 11 examples in both frameworks
- fix(prompt-composer): an Angular send named by its own words carries no aria-label on a server
- docs(command-palette): the page of the family, with 12 examples in both frameworks
- fix(command-palette): the Angular trigger keeps a drawn button's part, and the input no id
- fix(command-palette): the React palette highlights its first row in a server render
- fix(live-announcer): a server document builds no region and says nothing
- docs(message-scroller): the page of the family, with 11 examples in both frameworks
- fix(message-scroller): a consumer's click on the Angular jump runs first and can refuse it
- fix(message-scroller): an engine that never connected is destroyed without a window
- docs(message): the page of the family, with 12 examples in both frameworks
- fix(message): the React message is named by its author in a server render
- docs(upload): the page of the family, with 12 examples in both frameworks
- fix(upload): the Angular upload takes its size, states and description from a field
- fix(upload): the Angular upload renders on a server
- docs(attachment): the page of the family, with 12 examples in both frameworks
- fix(attachment): the React trigger is described by its detail and message in a server render
- docs(event-calendar): the day-content example names its on-call staff in plain letters
- docs(color-picker): the page of the family, with 12 examples in both frameworks
- fix(color-picker): the Angular color field takes its variant, read-only, invalid and required states
- fix(color-picker): a read-only Angular picker keeps its sliders enabled for assistive technology
- docs(event-calendar): the page of the family, with 12 examples in both frameworks
- fix(event-calendar): the Angular title and list days are native headings of the level
- docs(media-viewer): the page of the family, with 11 examples in both frameworks
- docs(media-viewer): the React claim story composes its bar with MediaViewerHeading
- feat(media-viewer): React composes the bar's heading with MediaViewerHeading
- fix(attachment): the Angular attachment group observes its removals in the browser only
- fix(media-viewer): the Angular viewer creates its stage controller in the browser only
- docs(carousel): the page of the family, with 12 examples in both frameworks
- fix(carousel): a carousel that does not rotate keeps its rotation control hidden
- docs(chart): the page of the family, with 12 examples in both frameworks
- fix(chart): the Angular chart draws its actions box only around projected controls
- docs(sparkline): the page of the family, with 11 examples in both frameworks
- docs(column-manager): the Angular data-grid example types its columns by its rows
- docs(transfer): the page of the family, with 12 examples in both frameworks
- fix(transfer): the Angular transfer names its moves and select-all boxes in a server render
- fix(listbox): an empty Angular listbox with a message draws no virtual canvas
- docs(dashboard-grid): the page of the family, with 12 examples in both frameworks
- fix(column-manager): the Angular part names are written after the view, a menu trigger's included
- fix(dashboard-grid): the Angular grid names its controls in a server render, and its detail mark as React's
- docs(column-manager): the page of the family, with 12 examples in both frameworks
- fix(column-manager): the Angular manager names its footer and trigger in a server render
- docs(saved-views): the page of the family, with 12 examples in both frameworks
- docs(data-list): the page of the family, with 12 examples in both frameworks
- fix(data-list): an Angular group heads itself with a native heading
- fix(data-list): React selection checkboxes are named by their own label, as Angular's
- docs(filter-bar): the page of the family, with 12 examples in both frameworks
- fix(filter-bar): the Angular bar names its parts on the server and its preset select by its input
- docs(detail-panel): the page description is quoted in its frontmatter
- docs(fullscreen): the page of the family, with 10 examples in both frameworks
- docs(action-bar): the page of the family, with 12 examples in both frameworks
- docs(detail-panel): the page of the family, with 12 examples in both frameworks
- fix(detail-panel): a React tabbed panel draws its strip and wires its sections in the server render
- fix(detail-panel): an Angular stacked section heads itself with a native heading
- docs(app-shell): the page of the family, with 12 examples in both frameworks
- fix(app-shell): the React aside resizer of a closed pane stays in the DOM, hidden
- docs(splitter): the page of the family, with 12 examples in both frameworks
- fix(splitter): the Angular bar renders its role and values on the server
- docs(scroll-area): the page of the family, with 12 examples in both frameworks
- docs(highlight): the accent-folding example uses an en-US name
- docs(markdown): the Angular renderers example compiles under strict templates
- docs(timeline): the page of the family, with 12 examples in both frameworks
- docs(highlight): the page of the family, with 12 examples in both frameworks
- docs(list-item): the page of the family, with 12 examples in both frameworks
- fix(timeline): the React current word stands beside the title, as Angular's
- docs(code-block): the page of the family, with 12 examples in both frameworks
- docs(markdown): the page of the family, with 12 examples in both frameworks
- fix(code-block): the Angular block matches React's tree, highlights in the browser and folds on Escape
- fix(markdown): a React task checkbox is named by its own label, as Angular's
- docs(prose): the page of the family, with 12 examples in both frameworks
- docs(stat-card): the page of the family, with 12 examples in both frameworks
- fix(stat-card): React parts a status has no use for stay in the DOM, hidden
- docs(status-indicator): the page of the family, with 12 examples in both frameworks
- docs(meter): the page of the family, with 9 examples in both frameworks
- docs(avatar-group): the page of the family, with 11 examples in both frameworks
- fix(avatar-group): a React member past the limit stays in the DOM, hidden
- docs(image): the page of the family, with 12 examples in both frameworks
- fix(image): an Angular image leaves no alt on its root
- docs(icon): the page of the family, with 10 examples in both frameworks
- docs(form): the React examples read the submitted values by key
- docs(typography): the page names the default tone
- docs(typography): the page of the family, with 12 examples in both frameworks
- docs(section): the page of the family, with 12 examples in both frameworks
- fix(section): an Angular sticky section measures its header in the browser only
- fix(section): a React section is named by its heading in the server render
- docs(page): the page of the family, with 11 examples in both frameworks
- docs(description-list): the page of the family, with 12 examples in both frameworks
- fix(description-list): the contract and the stories give the copy feedback its real 1.5 seconds
- docs(form): the page of the family, with 12 examples in both frameworks
- fix(form): the Angular form renders on the server
- docs(field-group): the page of the family, with 12 examples in both frameworks
- fix(datetime-field): the docs exports carry the family's name
- docs(datetime-range-picker): the page of the family, with 12 examples in both frameworks
- docs(time-range-picker): the page of the family, with 12 examples in both frameworks
- docs(datetime-field): the page of the family, with 12 examples in both frameworks
- docs(time-picker): the page of the family, with 12 examples in both frameworks
- fix(time-picker): an Angular picker hands invalid to its time field
- docs(calendar): the page of the family, with 12 examples in both frameworks
- docs(clock): the page of the family, with 12 examples in both frameworks
- docs(top-navigation): the page of the family, with 12 examples in both frameworks
- fix(top-navigation): the Angular bar draws its overflow panel in a server render
- fix(top-navigation): a React bar with a search draws its toggle in the server render
- docs(page-header): the page of the family, with 12 examples in both frameworks
- fix(page-header): a React header that starts collapsed hides its area in the server render
- docs(stepper): the page of the family, with 12 examples in both frameworks
- fix(stepper): a React panel of another step stays in the DOM, hidden
- fix(stepper): an explicit Angular linear=false wins over a linear default
- fix(stepper): a React stepper reaches and marks its steps in the server render
- docs(table-of-contents): the page of the family, with 12 examples in both frameworks
- fix(table-of-contents): the Angular list of a source is empty in a server render
- docs(navigation-menu): the page of the family, with 11 examples in both frameworks
- fix(navigation-menu): the Angular root draws its surface in a server render
- docs(side-navigation): the page of the family, with 12 examples in both frameworks
- fix(side-navigation): a React trigger beside a link is named by the row label in the server render
- docs(listbox): the page of the family, with 12 examples in both frameworks
- fix(listbox): an Angular listbox inside a field takes the field's size, states and description
- docs(tags-input): the page of the family, with 12 examples in both frameworks
- fix(tags-input): the Angular control renders on the server and names itself once
- docs(time-field): the page of the family, with 12 examples in both frameworks
- docs(date-field): the Angular adornments snippet is formatted
- docs(date-field): the page of the family, with 12 examples in both frameworks
- docs(otp-input): the page of the family, with 12 examples in both frameworks
- fix(otp-input): the Angular control renders on the server
- fix(otp-input): the Angular element stays a text input and resets to defaultValue
- docs(currency-field): the page of the family, with 12 examples in both frameworks
- docs(rating): the page of the family, with 12 examples in both frameworks
- docs(slider): the page of the family, with 12 examples in both frameworks
- fix(rating): an Angular rating inside a field is named by the field label
- fix(rating): the Angular spectrum axis names its labels tick-label, as the contract does
- fix(slider): a native form reset returns the Angular slider to its default value
- fix(slider): attributes written on the Angular host move to the input
- docs(segmented-control): the page of the family, with 14 examples in both frameworks
- fix(segmented-control): condense vertical renders on the server
- fix(segmented-control): a mark-only segment is named once, and both bindings draw its label box
- fix(split-button): the contract counts the seven tones of button
- docs(split-button): the page of the family, with 11 examples in both frameworks
- docs(toolbar): the page of the family, with 12 examples in both frameworks
- docs(button-group): the page of the family, with 12 examples in both frameworks

## 0.1.0-beta.42 — 2026-11-26

- feat(app-shell): nav-pinned holds commands above the list that scrolls
- feat(menu): a menu can be a sheet on a phone, its submenus a second step
- feat(select): the listbox can be a sheet on a phone
- feat(field): the help of a field can be a sheet on a phone
- fix(picker-panel): the sheet of a picker is modal over a scrim, and slides in and out
- fix(drawer): a content-sized bottom sheet follows its content both ways
- fix(popover, picker-panel): a sheet's grip has round ends, and the popover scrim reads the drawer's filter
- docs(toggle-group): the page of the family, with 13 examples in both frameworks
- docs(toggle): the page of the family, with 10 examples in both frameworks
- docs(pagination): the page of the family, with 12 examples in both frameworks
- docs(breadcrumb): the page of the family, with 11 examples in both frameworks
- test(docs): parity admits a folded breadcrumb's ellipsis item on the server
- fix(breadcrumb): Angular starts unfolded under defaultExpanded
- fix(toggle): React draws the label box and hands render the button wiring
- fix(pagination): a control in link mode has the box of a button
- fix(pagination): Last is disabled when the count is unset
- fix(collapsible): the contract lists peek among the provider's defaults
- fix(collapsible): a cancelled request inside an accordion no longer opens the panel
- docs(collapsible): the page of the family, with 12 examples in both frameworks
- docs(accordion): the page of the family, with 12 examples in both frameworks
- docs(loading-overlay): the page of the family, with 11 examples in both frameworks
- docs(floating-panel): the page of the family, with 7 examples in both frameworks
- docs(menubar): the page of the family, with 9 examples in both frameworks
- docs(context-menu): the page of the family, with 10 examples in both frameworks
- docs(hover-card): the page of the family, with 9 examples in both frameworks
- docs(action-sheet): the page of the family, with 12 examples in both frameworks
- test(docs): parity admits a page-scope loading overlay and a closed floating panel
- test(menubar): a disabled bar marks every Angular trigger disabled and opens none
- fix(floating-panel): a closed Angular panel is taken out of the page
- fix(hover-card): a shared card finds its trigger with target.closest(), since the delayed open reads no currentTarget
- fix(loading-overlay): the Angular cancel on slButton leaves the button the root of its family, and still takes focus
- fix(action-sheet): the Angular trigger on slButton leaves the button the root of its family

## 0.1.0-beta.41 — 2026-11-26

- fix(textarea): one row is as tall as the control height of its size
- fix(dismissable-layer): the Escape a layer answers is marked handled on every platform
- test(pickers): the Angular specs that empty a draft from the footer state clearable
- docs(evals): AF-09 and theme writes meet the thresholds in both bindings
- fix(calendar, pickers): the panel clears only what may be cleared, the weekend is the locale's, and the day it is can be stated
- fix(theme): a rule that writes an unknown token is refused, with the nearest token named
- test(core, popover): the chart option is read with its types, and the loading-states skill sends a saving control to its asked value
- docs(guidelines): AF-09, a control that saves at the press shows the asked value at once
- feat(currency-field): cents entry edits the digit the caret is against
- feat(popover): presentation="auto" is a bottom sheet on a phone, and the help of a widget, a column and a chart uses it
- feat(chart): end labels, dotted strokes, hidden axis labels, ticks and a second line on a time axis, and annotation labels in their tone
- fix(chart): the tooltip grows to the width of its rows, and the prose in it wraps at 18rem
- test(section): the provider of the nested heading test takes its own props
- feat(data-grid): isRowSelectable keeps a row out of the selection, and isRowMuted draws one that is no longer active
- feat(switch): the thumb of a pending switch is the shape of Loader, and loadingDelay holds it back
- fix(stat-card): the theme's hooks list the text of the label
- feat(tag, badge): an inline form no taller than the line of text around it
- feat(section): a title stated on a nested section draws the title form
- fix(stat-card): a short label leaves its room to the action, and an action is one line of the header
- fix(action-bar): align places the run beside a status
- fix(app-shell): a scrolling region holds its absolutely positioned descendants
- docs: the README links the documentation site and both Storybooks

### Guidelines

- Added: AF-09

## 0.1.0-beta.40 — 2026-11-25

- test(angular): the datetime-picker spec holds no empty suite, and the inline-message snippet is formatted
- test(agent-docs): the inline-message page is read in the words it states
- chore: an editor's swap file is no change of the tree
- feat(release, docs): every release publishes the docs and both Storybooks on GitHub Pages
- test(picker-panel): the sheet, the backdrop and the stories are read on the shared panel
- fix(calendar, picker-panel): a chosen day and a length are drawn in forced colors
- chore(demo): move Nexora to 0.1.0-beta.39 and the tokens of the picker panel
- fix(agent-docs): a shell with no reference is no family of the site
- refactor(core): the list helpers no panel draws are gone
- feat(datetime-range-picker): the four halves of a run on one panel
- feat(time-range-picker): the day as one axis, a clock for each end, and lengths
- feat(datetime-picker): a month beside a clock, and a draft that Apply writes
- feat(date-range-picker): each end in words, the length as a control, and shortcuts with their dates
- feat(date-picker): the value in words, shortcuts with their date, and the year a press away
- feat(time-picker): a clock behind the field, and a draft that Apply writes
- feat(calendar): a header per month, and weeks that are chosen whole
- feat(clock): every hour of the day in one grid
- feat(core): the arithmetic of a clock, and how far a date is
- docs(result-state): the page of the family, with 12 examples in both frameworks
- docs(inline-message): the page of the family, with 11 examples in both frameworks
- docs(skeleton): the page of the family, with 11 examples in both frameworks
- docs(link): the page of the family, with 10 examples in both frameworks
- docs(card): the page of the family, with 11 examples in both frameworks
- docs(visually-hidden): the page of the family, with 4 examples in both frameworks
- docs(aspect-ratio): the page of the family, with 7 examples in both frameworks
- docs(divider): the page of the family, with 8 examples in both frameworks
- docs(container): the page of the family, with 6 examples in both frameworks
- docs(grid): the page of the family, with 8 examples in both frameworks
- docs(inline): the page of the family, with 7 examples in both frameworks
- docs(stack): the page of the family, with 6 examples in both frameworks
- fix(link): a target on the anchor decides over external in Angular
- fix(divider): the name a page writes wins over the label in React
- fix(skeleton): a placeholder that covers content takes its exact place
- fix(aspect-ratio): the frame grows around taller content in a flex column
- fix(grid): a zero gap keeps the stated columns
- docs(tag): the page of the family, with 12 examples in both frameworks
- docs(progress-indicator): the page of the family, with 12 examples in both frameworks
- fix(progress-indicator): an indicator that is not loading draws nothing
- docs(kbd): the page of the family, with 11 examples in both frameworks
- fix(kbd): a key with no spoken name is read in Angular
- docs(badge): the page of the family, with 12 examples in both frameworks
- fix(badge): an anchored badge stays on its host in a layout that stretches its items
- docs(avatar): the page of the family, with 12 examples in both frameworks
- fix(avatar): a link and a button drawn as an avatar keep their own role
- docs(alert): the page of the family, with 12 examples in both frameworks
- fix(alert): the server HTML names the box by its title
- docs(toast): the page of the family, with 16 examples in both frameworks
- fix(toast): a controlled queue reaches the region in Angular, and defaultToasts seeds it in both bindings
- docs(tree): the page of the family, with 28 examples in both frameworks
- feat(tree)!: the cells of a row are written by name, and its keys, search and loading work in both bindings

## 0.1.0-beta.39 — 2026-11-24

- fix(docs): a code block is highlighted whatever the load of the machine
- feat(dialog, drawer): a token filters the page under a modal layer
- fix(section): an inline icon button in the tags stands as after a word
- fix(list-item): a step of space stands around the controls of a row
- fix(table): an expander with no mark stands on the middle of its content
- fix(calendar): a chosen day, month or year says aria-pressed on its button

## 0.1.0-beta.38 — 2026-11-24

- test(chart): the first tooltip waits for the engine it fetches
- feat(focus): a roving tab stop over a grid of controls
- feat(calendar): a month of records reads from the start of its days
- feat(table): expanderRoom keeps the marks of several tables in one column
- feat(message): the tile of an activity step takes its drawing from tokens
- fix(theme): a variant value is written once per scheme

## 0.1.0-beta.37 — 2026-11-23

- docs(evals): the theme variants material meets its thresholds
- feat(theme): a variant states CSS values, and its axes are one block of switches
- fix(chart): a family returned by renderTooltip takes the tooltip's full width
- fix(app-shell): a scrollbar token on one region draws that region's bar alone
- fix(chart): the theme is read in one style recalculation, with no custom property read
- test(styles): the rails of a table row are a runtime property
- feat(page): the resolved gaps are readable properties (reworked, #140)
- feat(section): a child of the body bleeds alone (reworked, #118)
- feat(calendar): a month without its header, a tooltip of the day, hairlines between days (reworked, #111)
- feat(message): an activity with no frame (reworked, #113)
- feat(table): guides="branch" draws a rail from the parent's mark to each child (reworked, #103)
- fix(button, dashboard-grid): an inline icon button centers its ink on the capital beside it (reworked, #106, #91)
- fix(collapsible): a Button drawn as CollapsibleMore keeps its place, over no legible text (reworked, #143)
- feat(floating-panel): content takes focus as it opens, steps and inset are stated (reworked, #132)
- fix(chart): a cleared range and removed annotations leave the plot (reworked, #108)

## 0.1.0-beta.36 — 2026-11-23

- docs(evals): the own-elements material meets its thresholds
- test(entity-picker): the stuck label test names groups by their records
- test(list): the rule of the inset fill is read between two rows at rest
- docs(page): the page size class reads the viewport until the first size report (fixed, #172)
- fix(list): the inset fill reaches past the content, which keeps the edge of its container (reworked, #162)
- feat(radio-group): the tile variant loses its media slot and hidden mark (removed, #101)
- docs(guidelines): own elements place a comparison mark by one shared scale (removed, #173; replaces #82, #88, #93 and #119)
- fix(entity-picker): the room around the field is measured against what clips the list (fixed, #109)
- fix(command-palette, entity-picker): rows end at a stuck group label instead of showing through it (reworked, #83)
- fix(button): size sets the font step of an inline button (reworked, #97)
- fix(button): an inline ghost icon button is a muted mark with no ground (reworked, #106)
- fix(dashboard-grid): the widget help centers on the first line of its title (reworked, #91)
- feat(button): widest reserves the whole content and centers what is visible (reworked, #138)
- fix(button): a danger outline or ghost button hovers on a tint of its solid (reworked, #90)
- fix(theme): the dark ink and edge of a tone stop at the reference and keep the seed's chroma (reworked, #92)
- fix(field-group): a question's legend takes the type of a field label (fixed, #57)
- fix(tooltip): the arrow is clipped to its outer half, so it does not show through a fading content (fixed, #39)
- feat(sparkline, progress-indicator): remove the comparison marks, keep the scale and the mark tokens
- test(page): take the stubs down when an assertion fails
- fix(page): the React page takes its size class from a size report only

### Guidelines

- Added: OE-11, OE-12

## 0.1.0-beta.35 — 2026-11-23

- fix(floating-panel): the title takes the heading face
- feat(floating-panel): a non-modal panel the reader drags, for tools that stay over the page
- feat(calendar): content inside a day, a label of its own and a layout that fills its column
- feat(progress-indicator): a segmented bar, one total split into parts
- feat(collapsible): a closed panel that keeps the start of its content in view
- fix(page): measure the size class on a size report only
- feat(typography): a typed text-box trim on Text and Heading, and one edge token for every trimmed label
- test(card): read the frame's name through the dataset index
- feat(collapsible, accordion, toolbar): frames a theme colors and lifts as it does a card
- test(progress-indicator): the compact form of a bar in a table cell
- feat(slider): a track that shows a scale, with no indicator over it
- feat(page): the page's size class from its own width, for code that chooses what to render
- test(data-grid): name the loader test's columns by label
- feat(button): a label that reserves the width of the widest text it can show
- feat(data-grid): first-load rows vary their lengths and follow the column's alignment
- feat(filter-bar): on a phone the filters button stands on the search line until a chip shows
- feat(switch): a control variant that sits the pill on the line of a row of fields
- test(select): a select beside a text field in a row keeps its content width
- fix(page): a level-1 detail panel in the body reads as the page itself
- feat(page): a gap between the blocks of a body, and a compact inset a theme sets
- feat(dashboard-grid): a persisted layout reads the store again when told it changed
- feat(markdown): source reads the inline image syntax
- fix(build): the published declarations resolve under nodenext
- feat(side-navigation): a whole-row trigger is marked as the destination
- fix(entity-picker): the popup opens above when the room below holds less than a list
- fix(menu): an open submenu keeps its place across renders of its parent
- feat(chart): a value axis of a stated label width, so stacked charts share a plot start
- fix(chart): the lowest value label stands on the axis line
- fix(chart): a theme color in any syntax mixes and fades as an rgb() one does
- fix(list-item): forced colors select the row as before under the inset fill
- fix(switch): the invalid edge stands outside the track at the edge width
- style(collapsible): format the indicator rules and their test
- feat(table): one band at the top of a frame, a head pinned as one element, a group band kept in view
- feat(list): an inset fill drawn as a rounded tile inside a gutter
- feat(list-item): an end that stays beside the title, and a truncated row of one height
- fix(list): a sticky group heading paints the ground the list stands on
- fix(list-item): the hover wash waits for a pointer that hovers
- fix(switch): an invalid switch marks the outer edge of the track alone
- fix(prompt-composer): text actions keep their shape under an aria-label, round buttons land on whole pixels, the text inset is published
- fix(status-indicator): the dot is a whole number of pixels at any root size
- fix(collapsible): the framed root fits its container and the mark sits on the title's line
- fix(tag): the root shrinks inside a flex row
- fix(checkbox): a label that does not wrap shrinks to its column
- test(stat-card): expect the loading value to center its placeholder
- feat(section): a body that runs edge to edge inside a surface section
- feat(card): a body that runs edge to edge
- feat(message): a leading icon for the source of an activity step
- feat(collapsible): a summary at the end of the trigger line
- feat(button): a flush side that stands the label on the edge of the text around it
- feat(checkbox): a control variant, one control tall with the halo inside its box
- feat(section): a heading drawn as a mixed-case title
- feat(table): a caption that names the table without being drawn
- fix(table): paint a body row's ground in its cells, once on a pinned cell
- fix(stat-card): stand the value placeholder at the middle of the value's line
- fix(select): keep one chosen value of a multiple select out from under its chip
- fix(select): draw one no-results line when a search matches nothing
- docs(entity-picker): say what clips a list kept out of the portal
- feat(chart): a token for the gap between the header title and description
- fix(data-grid): key the alignment rules on the grid's own cells
- fix(sparkline): write the ends of a position strip in full
- fix(sparkline): document the strip and the comparison in the family's docs module
- fix(sparkline): keep one docs object per docs module
- feat(sparkline): a position strip and a signed bar comparison
- feat(meter): a static value within a range, drawn as a length
- feat(table): parent rows that fold their children
- fix(button): list the radius step an inline button reads
- feat(button): an inline button is a word of the line it sits in
- feat(chart): select a span of the x axis with a drag
- docs(chart): a drag pans a zoomed chart; Ctrl+wheel and + − 0 zoom
- feat(stat-card): move a changed value from the number it showed
- feat(segmented-control): condense a row to a column that keeps its labels whole
- feat(list-item): a leading select part beside a link or button box
- fix(radio-group): list the space step the tile media gap falls back to
- feat(radio-group): picture tiles, with a media slot and the mark hidden
- fix(dashboard-grid): draw the widget help as an inline glyph, and widen its note
- feat(listbox): a column count for each group inside one listbox
- feat(listbox): tokens for a bordered option, the gap between options and the chosen edge
- fix(command-palette): paint a group label's surface only while it is stuck
- feat(icon-button): an inline icon button one line of its text tall
- feat(description-list): end the values of a row list with valueAlign
- fix(table): publish the cell padding in use on the cell
- fix(section): span the header actions over every row, and token the description gap
- fix(card): span the header actions over the title and its description
- fix(data-grid): keep a group row one line tall, and end a numeric header at its values
- fix(theme): keep the chroma of a tone's ink in the dark scheme
- fix(dismissable-layer): a modal layer covers the layers under it for outside presses
- fix(table): pin a sticky column on the ground its container publishes
- fix(button): draw the danger tone's edge and hover fill on outline and ghost
- fix(collapsible): round the trigger with the control corner
- fix(page): publish the ground it paints as --slotted-ground

## 0.1.0-beta.34 — 2026-11-05

- docs(drawer): add the form scene its reference entry names
- test(drawer): follow the form variant of the part selectors
- fix(form): space and bound every direct child of the form, not only fields
- fix(drawer): keep the parts in the panel's rows for a form around them

## 0.1.0-beta.33 — 2026-11-05

- fix(chart): keep a tooltip label beside a wide value and span added content
- fix(entity-picker): place content written outside the option parts in the label cell
- fix(upload): omit the start action on a held file when no adapter is set

## 0.1.0-beta.32 — 2026-11-05

- feat(chart): add the range series kind for a band around a line
- feat(chart): resolve the tooltip total word from the chart's messages
- fix(theme): regenerate hooks for the table row muted attribute
- feat(chart): add extent to ChartYAxis so a line fits its value axis to the data
- feat(table): add muted to TableRow for a record that is no longer active

## 0.1.0-beta.31 — 2026-11-04

- fix(theme): regenerate hooks for the dashboard widget help parts
- feat(dashboard-grid): add help beside a widget's title
- fix(collapsible): reserve space above the panel content
- feat(theme): add --slotted-overlay-max-block-size to cap an overlay's height
- docs(agent-docs): name the family that draws a message in compose and review
- fix(date-field): resolve today after the first render in Angular
- feat(theme): add --slotted-action-gap for adjacent labelled actions
- fix(docs): drop the level binding from the Angular List examples
- docs(list): add the List page and state the beta channel on the site
- fix(scroll-area): bound the viewport by maxBlockSize
- fix(message): style MessageActivity inside another family
- fix(dialog, drawer): type `children` as present in the render props of button parts
- fix(side-navigation): align a section label with the rows of a section without icons
- feat(dialog): add --slotted-dialog-footer-gap
- docs(readme): add badges, features, quick start and repository map
- chore(demo): move Nexora to 0.1.0-beta.30 and American English spelling

## 0.1.0-beta.30 — 2026-10-30

- test(agent-docs): use a prop no spelling turns into an HTML attribute
- refactor!: use American English spelling in code, docs and public API

## 0.1.0-beta.29 — 2026-10-30

- fix(media-viewer): download and retry keep the same height; the zoom gesture has no deadline
- feat(media-viewer): React and Angular reference pages, self-assessment
- feat(media-viewer): close at the end of the bar, drawn text and JSON, empty states
- docs(media-viewer): scope in Specialized, upload reopening and design index
- feat(media-viewer): Angular binding
- feat(media-viewer): React binding
- feat(core): media-viewer, the view arithmetic and the stage controller
- feat(media-viewer): stylesheet and harness
- feat(media-viewer): inventory, drawing and contract
- feat(tag): --slotted-tag-inset-inline sets the distance from the edge to the text
- fix(field-group): the question stays with its choices, at a field label's distance
- docs(guidelines): FM-25, a dialog's form fills the body
- fix(dialog): in full screen the viewport row is the layer height
- fix(description-list): the row folds at the term width plus the minimum value
- fix(date-picker,time-picker,datetime-picker): the inner field grows to the field width
- fix(message,message-scroller): part rules stop at a nested family
- feat(glyph): download and rotate-cw, for the media-viewer
- feat(theme): recipe variants chosen by the reader under data-slotted-variant-<axis>
- fix(attachment): pressing outside the name activates the trigger
- fix(dialog): title and description carry their typography outside DialogHeader
- feat(date,time pickers): grip at the top of the sheet, and pulling down closes
- feat(entity-picker,command-palette): the group label stays on top while the group is in view
- fix(drawer): sticky sheet header and resizer without a second surface layer at rest
- fix(theme): applyTheme adopts a constructed CSSStyleSheet, accepted under style-src without 'unsafe-inline'
- feat(stat-card): attention warning|danger paints the value and the border, independent of the delta tone

### Guidelines

- Added: FM-25

## 0.1.0-beta.28 — 2026-10-29

- fix(field,field-group): space before the requirement word; kind="section" on the group

## 0.1.0-beta.27 — 2026-10-29

- fix(tooltip): the arrow fades with the content on open and close
- feat(dialog): one measure token per size; wider sm, md and lg
- feat(select,combobox,multi-select,menu): group label stays at the top while the group is in view
- fix(drawer): bottom sheet scrim and footer follow the programmatic travel
- feat(tokens): own surfaces for the chart table view
- fix(styles): drawer, popover and card header without a trailing part keeps no empty column

## 0.1.0-beta.26 — 2026-10-29

- fix(dismissable-layer): CloseWatcher answers back; history release waits one task
- fix(select): SelectTrigger className and style go to the frame

## 0.1.0-beta.25 — 2026-10-29

- fix(form): tokens.json stops listing --slotted-page-sticky-top, a value written at runtime
- fix(select): a closed control names the option whose value is the empty string
- docs(guidelines): forms.md covers form layout (FM-18 to FM-24)
- feat(form, field): measured field column, aside, step between sections and field width
- fix(menu): the label names the described item; parts written as children stay on the grid

### Guidelines

- Added: FM-18, FM-19, FM-20, FM-21, FM-22, FM-23, FM-24

## 0.1.0-beta.24 — 2026-10-29

- test(angular): a file waits for the history traversal of a closed layer before teardown
- fix(overlays): an item's radius is concentric with the panel at every corner scale
- fix(table): the layer under a sticky column reads --slotted-table-sticky-surface
- feat(data-grid): a run of selected rows is one block

## 0.1.0-beta.23 — 2026-10-28

- feat(alert): AlertActions gives the buttons the alert's tone and size sm
- fix(drawer): the bottom sheet entry starts from rest

## 0.1.0-beta.22 — 2026-10-28

- test(data-grid): entering and leaving a refresh restyles the root and the veil, not the rows
- fix(drawer): the bottom sheet entry travels from the edge, or from where the exit stopped, to the stop
- feat(stat-card): emphasis="whole" draws the symbol, decimals and suffix of the value in the unit part
- feat(glyph): pencil, for an edit action
- test(icon): the calendar body centers on the label cap height at the three button sizes
- feat(markdown): parseMarkdown reads GFM tables
- fix(page): the footer enters and leaves by translate only, and the presence exit survives a ref that detaches and reattaches
- feat(tokens): backdrop-filter for the chart overlays and the drawer footer
- docs(agents): CLAUDE.md imports AGENTS.md, so a Claude Code session reads the repository instructions

## 0.1.0-beta.21 — 2026-10-28

- docs(agents): findings arrive as issues with the finding label and the .github/ISSUE_TEMPLATE form; the fixing commit closes the issue with Fixes #n
- feat(drawer): the programmatic travel of the bottom sheet
- fix(chart): the chart Angular snippet in a section passes in the format the workbench verifies
- feat(theme): the theme root declares the md step font-size and line-height, and text no family draws inherits 14px instead of the browser's 16px
- feat(tag): dashed variant
- test(alert): in a page banner whose message wraps, action and dismiss stay on the first line
- fix(field): field control roots declare flex-basis: content
- fix(chart): in Angular, without title, the plot is named by the aria-label written on the figure, as in React; docs and example of a chart the section already names

## 0.1.0-beta.20 — 2026-10-28

- docs(chart): without title, the plot is named by the Chart aria-label; example of a chart the section already names
- feat(button): IconButtonLink
- fix(date-picker): the date-picker and select roots stop declaring inline-size: 100%, which in a flex row made the whole row the basis of each item and cut the date
- chore(theme): regenerate hooks.json with the alert data-actions-placement
- feat(alert): actionsPlacement puts the actions at the end of the message line from 40rem; default end for reach page and below for the other reaches
- fix(portal): a layer's seeds are read on the element that declares them, not on the opener; opening a menu 24 levels deep in jsdom no longer takes 160 s

## 0.1.0-beta.19 — 2026-10-28

- docs(agent-docs): the React snippet says a router link only appears in a family's render; record-link evaluation case
- fix(app-shell): the aside-resizer of a column pane sits at the gutter center in inset and floating and at the seam center in flush and panel; the pane stops scrolling and only the aside-body scrolls
- fix(page-header): a back placed directly in the title area gets the nav back style
- fix(collapsible): a trigger without description centers the label and the indicator when the control height exceeds the content (align-content: center)

## 0.1.0-beta.18 — 2026-10-27

- test(agent-docs): the inline-message test handles the missing family capture
- chore(theme): regenerate hooks.json after --slotted-app-shell-resizer-color is removed
- test(app-shell): the resizer mark test finds the rule by the end of the selector, which Prettier keeps on one line
- docs(inline-message): a region's message is an alert
- feat(description-list): minColumnWidth sm | md chooses where the column count folds
- feat(app-shell): the aside-resizer draws the splitter mark at rest
- chore(demo): demo:refresh pins Nexora to the current version (pack-beta --pin); Nexora moves to 0.1.0-beta.17
- fix(angular): the currency-field and menubar inputs become public; a source test refuses protected input, model or output

### Guidelines

- Added: CP-11

## 0.1.0-beta.17 — 2026-10-27

- docs(agent-docs): OV-07 and OV-08 take the overview to dashboard-grid and forbid a frame inside a frame; LA-06 limits sticky by the scroller height; compose-screen routes an own sticky to LA-06
- feat(page): the page publishes --slotted-page-scrollport-block-size, the scroller height, as the ceiling of a sticky element under an inset canvas
- feat(dashboard-grid): rows=auto draws the content height in sub-rows (DASHBOARD_SUBROWS); a widget inside a component or fragment declares itself to the grid; fix(dashboard-grid): Reset asks for the defaultLayout and persisted layouts return theirs; a widget's chart fills the body at every size
- feat(stat-card): the trend follows the figure height in inline and bleeds to the card edges in stacked; the line is smoothed and has an area by default
- feat(chart): Chart and SlChart generic over the row; data accepts rows typed by interface and series, x and recordKey only name row keys

### Guidelines

- Added: OV-07, OV-08

## 0.1.0-beta.16 — 2026-10-26

- docs(list-item): the anatomy states each part's parent and the anatomy scene shows a row read with two actions and when to use end or actions; feat(list-item): in development, body, label and description outside the box, and the box inside a body, warn once per part (items 21, 22)
- fix(calendar): a marked day's name reads '12, 2 items' in Angular too (Prettier-protected template)
- feat(calendar): marks marks the days with items (mark part, tone, count in the accessible name); fix(attachment): the thumbnail loads with loading=lazy and decoding=async; item 20 recorded as usage
- feat(dashboard-grid): renderDetail (React) and slDashboardWidgetDetail (Angular) put the router link in the widget corner; feat(link): size axis, and the stat-card, section and chart actions fix sm for links; fix(table): the pinned cell paints the row background over the page surface
- feat(dashboard-grid): expandedFrom moves the expanded class threshold (the root writes data-size-class and the CSS follows it); rows="auto" draws the widget with the rows the content measures, without storing them; headingLevel defaults to 'auto', one level below the outline
- feat(prompt-composer): PromptComposerDictate dictates through the platform SpeechRecognition (@slotted/core/dictation, mic glyph, dictation reason); fix(prompt-composer): the ring glow is the blur ink over the composer box, without a mask and without overflow on the container
- feat(markdown): source reads a CommonMark subset through parseMarkdown in @slotted/core/markdown, only the syntax of the types in allow; fix(message): a bubble with Markdown measures the text (prose stops being a size container inside it); fix(dialog): the body and footer fix their rows, and a full-screen dialog without a body seats the footer at the bottom
- feat(drawer): --slotted-drawer-slide-duration and --slotted-drawer-slide-exit-duration govern the slide per transition (the drag sheet keeps the platform smooth scroll); under drag=panel every region inside the panel passes vertical overscroll to the sheet; fix(message-scroller): content without items does not stay pending
- feat(drawer): DrawerActions puts actions beside the title, on its line; a size="full" bottom sheet with drag=panel seats the footer at the screen bottom; an overlay sheet only draws the side borders when it is narrower than the viewport, and size="full" draws none

## 0.1.0-beta.15 — 2026-10-24

- chore(theme): hooks.json regenerated with the drawer data-sheet-ready attribute
- fix(drawer): opening the sheet does not force layout
- feat(drawer): the bottom sheet moves through the platform scroll

## 0.1.0-beta.14 — 2026-10-23

- fix(drawer): closing by dragging is fluid and does not shrink the next opening

## 0.1.0-beta.13 — 2026-10-23

- fix(drawer): the bottom sheet follows the finger in fast gestures without jumps
- feat(alert, toast, dialog): tone marks from the status-* set, the same map as inline-message (danger is a circle with !, warning is the diamond); the alert and toast icon box is the mark size, because the glyph fills the box edge to edge; status marks plan checkpoint
- feat(status-indicator): the mark stays on the first line, centered on the capitals, and the label is an inline-block with baseline-source: first, so it wraps with a hanging indent and aligns the table row by the first line; td/th root keeps its own display; new detail part (detail prop in React, slStatusIndicatorDetail in Angular); status-* glyphs for the six statuses; the pulse becomes a pseudo-element of the mark
- feat(inline-message): the mark is an inline box on the first line, centered on the capitals (0.5cap, rounded to the device pixel), and the following lines hang under the text; mark of round(1em, 2px), line height rounded up to 2px and box trimmed to the capitals and the baseline (text-box); status-* glyphs; R5 gains the inline anchor form
- feat(glyph): status marks drawn by hand on grids of 12, 14 and 16, each cut at a whole unit of its own grid; the warning is a diamond, symmetric on both axes; the React and Angular Glyph draw the three grids and icon.css shows the one for the box size by container query (12 below 1dppx); the harness draws the same; the "No triangle glyph" rule of the briefing points to status-*
- fix(styles): the popup layer only moves and the fade passes to the content, so the content backdrop-filter blurs on every frame of entry and exit
- feat(react): useRovingFocus, the menu keyboard model for a custom list
- perf(drawer): the bottom sheet drag, by the body and by the separator, sizes the panel once and moves it only by translate; the release animates from the live position with the hand velocity and the fling leaves in one continuous motion in the time the layer declares; extent requested once, on arrival
- feat(theme): data-slotted-corners axis (square, soft, standard, round) compiled from the theme corners map; each entry is a partial radius scale and the theme tokens that read it are declared again in the scope; ThemeScope gains corners in React and Angular, the portal carries the attribute and the default theme brings the four scales
- fix(dismissable-layer): closing the layer to navigate keeps the destination: the step back of the entry is not taken when the location is no longer the one the entry was pushed at
- fix(theme): a rule that starts at the scheme and continues to a public hook is now refused with the form &[data-slotted-scheme] …, because the scheme element is the @scope root and never its own descendant; contract.ts regenerated with the new tokens; theme-app shows the form that matches
- fix(docs): splitter, scroll-area and action-sheet exported the docs outside the member key and came out with an empty api; data-grid used dataGrid instead of data-grid; the check compares the keys with the contract members; the splitter says it has no accessible name by default
- feat(styles): --slotted-<family>-backdrop-filter on menu, popover, tooltip, drawer, action-bar, select, combobox, entity-picker and date-picker; none under prefers-reduced-transparency and forced-colors
- feat(table-of-contents,chart,kbd): the sticky column of the table of contents sits --slotted-table-of-contents-sticky-inset away from the header; Chart actions and toolbar share the margin that centers them on the title row; kbd gains --slotted-kbd-surface, --slotted-kbd-border-color and --slotted-kbd-color
- feat(section): the stuck header writes data-stuck and reads --slotted-section-header-background; the ground=surface divider runs edge to edge; the anatomy gains the Parent column and a description outside the title warns in development

## 0.1.0-beta.12 — 2026-10-22

- perf(data-grid): the resizer drag moves only the guide and applies the width on release, always

## 0.1.0-beta.11 — 2026-10-22

- test(agent-docs): index access in the axis table test
- test(agent-docs): --slotted-material-backdrop is a scheme token and not a color; the design system export drops it
- test(styles): resize-guide in the data-grid fragment and the tabs marker as a named R7 exception
- perf(tabs): the marker slides by translate and scale from the box where it was (FLIP in createIndicator), on the compositor
- docs(compose-screen): Done measures on the production build at 375 px (Event Timing ≤ 200 ms, mounted rows limited to the window or the requested pages); Compose says which data-grid props to keep stable
- docs(guidelines): LP-12 and LP-14 without contradiction
- docs(guidelines): LA-03 for every title and LA-07 (footer action-bar on one row on the phone); review-screen and compose-screen verify both at 360 px
- feat(theme): themeConformance accepts thresholds.layerStep (0.04 by default) and the failure names the option
- fix(toolbar, action-bar): the overflow control name comes from the toolbar and actionBar families of the catalog, with ICU plural in en-US and pt-BR; React and Angular
- fix(action-bar): below 24rem only the bar without overflow stacks; with overflow it keeps one row and folds the actions that have a counterpart
- fix(button): label on one line at its width, without breaking inside the word; ellipsis only when the container holds the control narrower than the label
- fix(app-shell): the parts and root render receives the ref, which is also how the shell registers the part (AppShellFooter with render stopped registering)
- fix(detail-panel): the stacked section count goes to SectionTags, outside the heading and its accessible name, on the optical axis of the capitals (React and Angular)
- feat(drawer): data-expanded on the bottom sheet that fills the layer (or size=full)
- perf(drawer): the bottom sheet drag writes the position to the layer without per-move state
- docs(drawer): size default per side (content at top and bottom, md at start and end) in the contract and in both tables; the axis table writes a default that depends on another axis as a sentence
- feat(data-grid): resizeMode="deferred"
- fix(data-grid): load more by IntersectionObserver without root over the last loadMoreThreshold rows
- fix(data-grid): the resizer of the last column is the one of the last column header, not the last child of the row
- docs(data-grid): rule for props compared by identity (columns, disabledKeys, function rowKey) and for those read at render time; examples without those props inline, with verification
- perf(data-grid): tree renderers and callbacks read at render time, rows respond only to presence; useMessages compares texts by value and calls functions through the latest version
- fix(spinner): inline SVG ring stroked by CSS, without data: images (appears under img-src 'self'); the spin is a rotate on the compositor and continues with the main thread busy; spinner-busy scenario
- docs(section, detail-panel): region with its own ground republishes --slotted-page-ground; sticky row, token and panel example with scroll="self"
- feat(page-header): under the narrow step, a toolbar that folds sits on its own row below a rich title (visual, marks, subheading); LA-03 and contract with the same split
- feat(page-header): root and title-area ground with background-color transition (--slotted-page-header-ground-duration and -easing)
- feat(theme): --slotted-material-backdrop becomes a scheme token; default theme with 6 px blur in light, 20 px in dark and none in high contrast
- fix(dialog): plain panel stays opaque and the children do the fade, so the backdrop-filter of an inner material shows from the first frame; --slotted-dialog-backdrop-filter token
- feat(page, detail-panel): footers as material
- feat(toast): --slotted-toast-backdrop-filter token on the raised item, off under reduced transparency and forced colors
- feat(command-palette): --slotted-command-palette-backdrop-filter token on the root, off under reduced transparency and forced colors
- feat(page-header): material

### Guidelines

- Added: LA-07

## 0.1.0-beta.10 — 2026-10-22

- build: Prettier and ESLint split by core with stable per-slice cache (full formatting 7 s warm, lint 6 s); performance tests outside verify, with the machine idle
- build: pnpm check in ~25 s
- fix: Angular progress bar restarts per parity branch (no NG0956); long list test with 150 records to fit the suite time
- build(turbo): agent-docs verify after core, theme and themes
- fix: info seed mirrored in the portals; React modules without CSS import, explicit per-family sheets
- chore(theme): regenerate contract, hooks and proof snapshot
- test(theme): info seed in the recipe.test fixture
- chore(react): format the tsconfig
- feat(react): per-family CSS imported by its own chunk and per-family sheets; recipe in theme-app
- feat: prompt-composer emphasis ring; AF-07, AF-03 and waiting-states with the page-header bar for the page refresh
- feat: entity-picker option parts, option window in long lists, space between form fields
- feat: dialog and drawer mounted open enter animated and signal the end (onOpenChangeComplete), actions in inline-message, slot and tone per slice in the pie
- fix: autofill paints the whole control, loaded avatar without tone background and surface prop, optical glyph offsets with declared body
- feat: info tone in theme and families, ink per data slot (--slotted-data-N-on), field ring offset (--slotted-control-focus-ring-offset); recipe is generated by the calibrator again
- feat(theme): dark accent border and text on the seed hue, visible dark surface ladder, data ladder derived from the accent and safe for color blindness
- feat: indeterminate bar on the compositor, data-grid keeps the empty state when reloading (loading initial/refresh), sparkline only animates a data change and has a minimum width
- fix: data-grid/data-list busy by veil, page-header progress on the closing line in any order, progress sweep restarts on every paint
- fix: render props of the link families without undefined members (DefinedProps, definedProps), prompt-composer ring without text color transition
- fix: native light-dark() in the React styles.css, dialog focus regression covered, entity-picker without spellcheck by default
- fix(spinner): the ring is now drawn as a vector, without jaggies, blur or clipping
- feat(section): title as label, tags part on the baseline and space between sections of the component itself
- test(react): performance tests run one file at a time
- perf(data-grid): a scroll step no longer redoes the layout and style of the whole grid

### Guidelines

- Added: FM-17

## 0.1.0-beta.9 — 2026-10-21

- test(react): the cost of selector keys is measured against the same selectors by value, not in runner milliseconds
- test(angular): the bundle names the family by the selector key or by hostSelectorKey
- fix(build): package verifiers and theme hooks in the keyed form; directional glyphs from the theme font
- perf: selector key per part and family; dialog, data-grid, roving focus and page without repeated work
- docs(guidelines): LP-15 to LP-17, OV-06, AF-08 and CP-10; compose-screen names the domain values before choosing the family
- fix: docs in English, data-grid selectRow and synchronous commit, currency-field unit, tags-input suggestions, dialog as form

### Guidelines

- Added: AF-08, LP-15, LP-16, LP-17, OV-06
- Rewritten: CP-07 → CP-10

## 0.1.0-beta.8 — 2026-10-21

- fix(drawer): opening a sheet does not force layout
- feat(dialog): a full-screen dialog retreats for the virtual keyboard
- fix(command-palette): focus stays on the input while the palette is open, and a touch that scrolls the list does not move the highlight
- test(react): tests in Chromium
- fix(date-field, time-field, datetime-field): each segment has the unit name, from the catalog of the language in force
- fix(calendar): the pagination buttons carry the name of the step they take
- fix(tabs): the marker moves by left and inline-size, the two layout properties on the same thread

## 0.1.0-beta.7 — 2026-10-20

- fix(presence): reversible stop() for React StrictMode, destroy() is final again
- chore(theme): regenerate the contract with menu width and the ring inset
- fix(app-shell, side-navigation): the ring inset is published from --_row-ring-inset, and the side-navigation tokens.json lists it
- fix(side-navigation): the contract reads --slotted-app-shell-row-ring-inset
- feat(menu): width 'content' | 'anchor'
- fix(button, kbd): the Button slot stops imposing display:block and 16px on a key
- fix(app-shell): the seam rereads the color in each region; nav head, body and foot share the bar rail and a focus ring inset (--slotted-app-shell-row-ring-inset), and side-navigation keeps the row border
- fix(table): TableEmpty writes its own row
- fix(presence): destroy is reversible

## 0.1.0-beta.6 — 2026-10-20

- ci(release): a single validation
- style(harness): format tabs-marker.mjs
- Revert "feat(segmented-control): gap between segments of --slotted-space-2, one step above the ring; the thumb keeps the height"
- Revert "docs(plans): sixth iteration
- feat(segmented-control): gap between segments of --slotted-space-2, one step above the ring; the thumb keeps the height
- feat(segmented-control): dividers back, refined
- feat(segmented-control): segments spaced by the ring step and without dividers; the thumb moves one column and one gap, and the radio covers half the gap on each side
- feat(segmented-control): neutral look
- fix(stat-card): @scope boundary anchored on :scope
- fix(tabs): the marker slides only when the selection changes, with medium duration on a curve that starts and ends slowly; a new measurement of the same tab no longer animates it
- feat(tabs): --slotted-tabs-marker-offset

## 0.1.0-beta.5 — 2026-10-20

- perf(angular, popups): data-open and data-positioned written on the element in the opening task, without waiting for the next check
- perf(pickers): surface mounted, in the portal and positioned at the opening commit; entry focus and time list reveal on the next frame
- perf(side-navigation): flyout with portal and positioner in layout effect, data-open written by the measurement
- perf(cascader): data-open written by the measurement that positions the layer, at the opening commit
- perf(entity-picker): data-open written by the measurement that positions the popup, at the opening commit
- perf(tooltip): data-open written by the measurement that positions the hint, without a positioned render; portal layer when the pointer or focus arrives
- perf(menu): data-open on the first frame after the click; entry focus moves on the next frame
- perf(popover): data-open on the first frame after the click; initial focus moves on the next frame
- perf(multi-select, combobox): data-open on the first frame after the click, like select; popup-open.mjs scenario per family
- perf(select, angular): the recorded press replaces the box read on click, the portal layer is born on focus or press, and the highlight reveals on the next frame
- fix(stat-card): part rules in @scope with boundary at the content of a nested family
- perf(select, core/positioner): data-open on the first frame after the click
- fix(agent-docs): renderExamples in its own directory per call
- fix(core/measure): createIndicator writes data-positioned at the second position, without requestAnimationFrame
- feat(tabs): a marker in the list that slides by translate, in the tab content box, with thickness, radius, inset and hover opacity tokens
- feat(core/measure): createIndicator
- feat(page-header): a single background under a title without header-area and --slotted-page-header-backdrop-filter while stuck
- feat(react): slotted-agent-docs bin
- fix(agent-docs): SKILL.md and guideline paths relative to the file itself; the snippet declares the base in the first sentence
- fix(table, scroll-area, chart): scroll region ring only for keyboard focus; the browser ring leaves for pointer focus
- fix(app-shell): main receives tabindex only for the focus of the skip link and focusMain; a click on the content does not focus it
- feat(core/focus): focusTarget and createFocusOrigin
- fix(stat-card): value of StatCardValue and StatCardDelta accepts undefined under exactOptionalPropertyTypes

## 0.1.0-beta.4 — 2026-10-20

- test(accordion): the 100 ms wall-clock ceiling is removed
- test(table): the wall-clock ratio test is removed
- fix(theme): contract generated alongside the --slotted-table-edge-inset token and data-edges
- fix(date-picker): SlDatePicker generic over the value type
- feat(date-picker): granularity month
- docs(text-field): the type row names the control that replaces each type outside the list
- docs(agent-docs): CP-09 e LP-14
- feat(tabs): deferPanels and useTabs().shownValue
- feat(page): development warning when PageBody is missing
- fix(select): the closed control shows the SelectItem label without items
- feat(table): edges inset and flush
- perf(overflow): the scroll shadow measures on the first ResizeObserver report
- perf(accordion): fifty closed items mount in one commit and without a style read
- perf(combobox): opening and moving the highlight recount the list once per render

### Guidelines

- Added: CP-09, LP-14

## 0.1.0-beta.3 — 2026-10-19

- feat(react): usePressSelection
- feat(button): justify between
- feat(theme): translucent material
- perf(filter-bar): compact mode and sticky measure only on the observer report
- perf(page-header): the sticky-header measures on the first ResizeObserver report
- perf(chart): the theme is read once per context and never inside the mount
- fix(agent-docs): the design system export reads a state layer as a color with alpha
- fix(theme): generated fonts and proof snapshot alongside the contracts
- fix(react): the package stops bundling react-dom
- docs(dialog): who owns the panel inset
- feat(chart): annotation labels without overlap
- feat(currency-field): display appearance
- feat(list): end of group header and ruled variant
- feat(segmented-control): underline variant
- feat(table): group row, current row and row action
- feat(theme): neutral tone, state layers and tracking
- perf(positioner): one computation for the requests made in the same task
- fix(app-shell): the navigation comes back open on leaving overlay

## 0.1.0-beta.2 — 2026-10-17

- fix(docs): llms.txt lists the skills/index.md of each binding
- fix(agent-docs): renderExamples removes the global require it defined
- docs(agent-docs): 2026-10-17 evaluation report
- fix(agent-docs): returns own-element to the original case and takes focus to seat-map
- fix(agent-docs): brand-theme accepts the accent seed in any form of the API (ThemeScope seeds, seedStyle, theme definition) and checks the brand hex; a partial run prints the report instead of overwriting the one in docs/history/evals
- fix(agent-docs): seat-map accepts seats drawn by toggle, toggle-group or checkbox in place of the hand-written focus, target and forced colors
- feat(agent-docs): the evaluation records each session in a journal and resumes from it
- perf(agent-docs): the evaluation runs --jobs sessions at the same time (4 by default) and ends a session after 15 minutes; the first failure prevents new sessions
- fix(agent-docs): brand-theme accepts the brand passed by seedStyle({ accent }) from @slotted/theme/seeds
- fix(agent-docs): the evaluation no-literal ignores the step of a media or container query and comments, like specs/demo-screen-tokens.test.mjs
- fix(agent-docs): build-own-element names the :focus-visible selector, the focus ring tokens, --slotted-target-min and forced-colors: active
- fix(agent-docs): uses-family in React accepts any component the family exports (SkeletonText, ProgressBar, Loader) or the subpath import
- fix(agent-docs): the evaluation stops when a session does not run
- fix(agent-docs): the evaluation installs the fixtures of all bindings before the first session, and the Angular fixture pins @angular/forms, a peer of @slotted/angular
- fix(agent-docs): theme-app measures restyling by the appearance the CSS changes in a family, like review-screen and the snippet
- fix(agent-docs): the design system book says where a rule id (CP-01) is resolved
- fix(agent-docs): review-screen flags application CSS that changes the color, border, radius, padding or type of a family, and not any selector on data-ui
- docs(agent-docs): the maintainer guide describes the design system export
- feat(agent-docs): design system export
- feat(agent-docs): design system component folders
- feat(agent-docs): design system tokens.json
- docs(agent-docs): design of subproject 4
- docs(agent-docs): the maintainer guide cites the evaluation seeds, the line of each skill in the snippet, the generated skills/index.md and the theme API in the catalog
- feat(agent-docs): theme-app skill
- feat(agent-docs): build-own-element skill
- fix(agent-docs): index.md points to skills/index.md, which lists each skill with its description
- feat(agent-docs): review-screen skill
- docs(agents): the 0.x betas go out on the latest dist-tag, as scripts/release.mjs publishes
- feat(agent-docs): evaluation with a seed screen
- feat(agent-docs): the catalog reads the public API of @slotted/theme and @slotted/themes (exports, command, subpaths, theme attributes, seeds, layers, schemes and densities); the {{themeScope}} placeholder names the React ThemeScope and the Angular slThemeScope, checked against the binding code
- docs(agent-docs): design of subproject 3
- feat(agent-docs): the rules for reports, builders, conversations, workspaces and ledgers now hold for any application
- docs(token-foundation): the Glyph sentence names the family's own icon instead of pointing to a removed predecessor
- fix(agent-docs): final review
- test(agent-docs): own-element case
- docs(agent-docs): maintainer guide (what to edit, what is generated, release sequence) and skill writing guide; each skill requires an evaluation case and each case an existing skill
- refactor(agent-docs): the id registry is read from the topics, now and at the last tag; ids.json goes away, and a new rule is edited in a single file; the release reads the same registry
- feat(agent-docs): own-elements topic (OE-01..OE-10)
- feat(docs): the site serves the tokens.md of each binding and lists it in llms.txt
- feat(agent-docs): each binding publishes tokens.md, cited by index.md; the text goes through the catalog and the publication filter
- feat(agent-docs): renderTokens
- feat(theme): the contract says what each token is for
- feat(theme): token-groups
- docs(agent-docs): plan of subproject 2
- docs(agent-docs): design of subproject 2
- fix(agent-docs): final review
- fix(tabs): the close control is neutral and round, like the dialog close, and sits at the tab inset distance from the last letter
- fix(progress-indicator): the bar thickness becomes 4, 6 and 8 pixels
- perf(dashboard-grid): dragging stops producing long tasks
- feat(agent-docs): pnpm eval:agent-docs
- feat(agent-docs): core of the effectiveness evaluation
- feat(release): the changelog entry lists the guideline rules added, retired and rewritten, by the ids.json diff against the previous tag
- docs(nexora): the demo reads the agent instructions as a consumer
- feat(docs): the site serves the guidelines and skills of each binding as the package publishes them, and llms.txt lists them; the binding READMEs say where the snippet goes
- feat(agent-docs): compose-screen product skill
- feat(agent-docs): waiting-states product skill
- docs(guidelines): ER, BR, OV and PM move to the package; PM-03 retired in the package and rewritten in Nexora as PC-01, a procurement domain rule; citations of demo spec sections (§) forbidden in the published text; the demo keeps only the rules of its domain
- docs(guidelines): LP, RP and FM move to the package
- docs(guidelines): AF, LA, SC and CP move to the package
- docs(guidelines): the writing protocol gets a single source in tools/agent-docs/content, with Verified in only in the source and Check written for the consumer; reading protocol published; the demo points to both; the resolver accepts the format vocabulary and the docs paths that exist
- test(agent-docs): the published content enters pnpm check
- feat(agent-docs): the build writes guidelines/ and skills/ from tools/agent-docs/content, with {{docsDir}} and {{package}} per binding; index.md gains the Guidelines and Skills sections; turbo rebuilds the bindings when content/ changes
- feat(agent-docs): guideline ID registry
- feat(agent-docs): resolution of backticked names against contracts, theme, tokens and properties declared in the sheets
- feat(agent-docs): parsing, validation and rendering of the guideline topics
- docs: plan of the product agent material
- docs: design of the product agent material
- chore: delete .codex
- docs: result of the triage of the recorded defects
- fix(multi-select): the grid carries the field label and the count, as the contract says
- fix(drawer): an inline panel without a role writes no name
- fix(menu): the trigger render props carry children as required
- fix(nexora): row headers with customer identifiers ask for text="nowrap"
- fix(number-field): the scrub mark is its own bidi run
- fix(app-shell): the hover of a navigation row shows over the inset canvas background
- fix(stat-card): the action is a whole touch target on a coarse pointer
- docs(feedback): the ledgers stop saying uncommitted on 141 lines, all merged into main on 2026-10-15; combobox and calendar (React) become fixed with the evidence
- fix(combobox): the list reveals the highlight without scrolling the page and hides what the filter removed
- docs: triage of the recorded defects
- feat(event-calendar): now
- fix(data-grid): a Tab stop with a selection column in Angular

### Guidelines

- Added: AF-01, AF-02, AF-03, AF-04, AF-05, AF-06, AF-07, BD-01, BD-02, BD-03, BD-04, BD-05, BD-06, BR-01, BR-02, BR-03, BR-04, CP-01, CP-02, CP-03, CP-04, CP-05, CP-06, CP-07, CP-08, CV-01, CV-02, CV-03, ER-01, ER-02, ER-03, ER-04, FM-01, FM-02, FM-03, FM-04, FM-05, FM-06, FM-07, FM-08, FM-09, FM-10, FM-11, FM-12, FM-13, FM-14, FM-15, FM-16, LA-01, LA-02, LA-03, LA-04, LA-05, LA-06, LG-01, LG-02, LP-01, LP-02, LP-03, LP-04, LP-05, LP-06, LP-08, LP-09, LP-10, LP-11, LP-12, LP-13, OE-01, OE-02, OE-03, OE-04, OE-05, OE-06, OE-07, OE-08, OE-09, OE-10, OV-01, OV-02, OV-03, OV-04, OV-05, PM-01, PM-02, RE-01, RE-02, RE-03, RE-04, RE-05, RE-06, RE-07, RE-08, RE-09, RP-01, RP-02, RP-03, RP-04, RP-05, RP-06, RP-07, RP-08, RP-09, RP-10, RP-11, RP-12, RP-13, SC-01, SC-02, SC-03, SC-04, SC-05, SC-06, WS-01, WS-02

## 0.1.0-beta.1 — 2026-10-15

- docs(release): the command that configures the trusted publisher of a new package
- feat(release): releases without token or OTP
- docs: documentation aligned with the public beta

## 0.1.0-beta.0 — 2026-10-15

- First public beta: `@slotted/react`, `@slotted/angular`, `@slotted/core`, `@slotted/theme`, `@slotted/themes` and `@slotted/styles`, with 124 component families specified in `specs/components/`.
