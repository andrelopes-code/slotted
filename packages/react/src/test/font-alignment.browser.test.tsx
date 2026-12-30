import { plainDate, plainDateTime } from '@slotted/core/date';
import { setFilter } from '@slotted/core/filter';
import { emptyGridView, serializeGridView } from '@slotted/core/grid';
import { render } from '@testing-library/react';
import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { ActionSheet, ActionSheetContent, ActionSheetItem, ActionSheetList } from '../action-sheet';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '../fab';
import {
  FloatingPanel,
  FloatingPanelClose,
  FloatingPanelHandle,
  FloatingPanelTitle,
} from '../floating-panel';
import { ActionBar, ActionBarAction, ActionBarActions, ActionBarStatus } from '../action-bar';
import { Alert, AlertActions, AlertContent, AlertDescription, AlertTitle } from '../alert';
import { Amount } from '../amount';
import { Badge } from '../badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '../breadcrumb';
import { Button, IconButton, ToggleButton } from '../button';
import { Cascader } from '../cascader';
import { Card, CardActions, CardHeader } from '../card';
import { Checkbox } from '../checkbox';
import {
  Collapsible,
  CollapsibleHeader,
  CollapsibleMore,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '../collapsible';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '../combobox';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '../description-list';
import { DetailPanel, DetailPanelBody, DetailPanelSection, DetailPanelTabs } from '../detail-panel';
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle } from '../dialog';
import { Divider } from '../divider';
import { FilterBar } from '../filter-bar';
import { FilterBarSheetOption } from '../filter-bar/filter-bar-sheet-option';
import { EventCalendar } from '../event-calendar';
import {
  Drawer,
  DrawerActions,
  DrawerBack,
  DrawerClose,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
} from '../drawer';
import { Field, FieldHeader, FieldHelp, FieldIndicator, FieldLabel } from '../field';
import { Glyph, Icon } from '../icon';
import { Inline } from '../inline';
import { InlineMessage } from '../inline-message';
import { Link } from '../link';
import { LoadingOverlay } from '../loading-overlay';
import { List } from '../list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemLabel,
  ListItemStart,
  ListItemSwipe,
  ListItemSwipeAction,
} from '../list-item';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '../listbox';
import { MediaViewer, MediaViewerStage, MediaViewerZoom } from '../media-viewer';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '../menu';
import { NotificationCenter } from '../notification-center';
import {
  Bubble,
  BubbleContent,
  BubbleMeta,
  Message,
  MessageActivity,
  MessageActivityStep,
  MessageBody,
  MessageFooter,
  MessageReceipt,
  MessageTime,
  MessageVersions,
} from '../message';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from '../multi-select';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '../navigation-menu';
import {
  Pagination,
  PaginationItems,
  PaginationNext,
  PaginationPrevious,
  PaginationStatus,
} from '../pagination';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '../page-header';
import { Radio, RadioGroup } from '../radio-group';
import { Rating, RatingSummary } from '../rating';
import { RelativeTime } from '../relative-time';
import { RollingNumber } from '../rolling-number';
import { SavedViews } from '../saved-views';
import { Sensitive } from '../sensitive';
import {
  Section,
  SectionActions,
  SectionDescription,
  SectionEyebrow,
  SectionHeader,
  SectionHeading,
  SectionTags,
  SectionTitle,
} from '../section';
import { Segment, SegmentedControl } from '../segmented-control';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import {
  SideNavigation,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
} from '../side-navigation';
import { StatusIndicator } from '../status-indicator';
import { Stepper, StepperList, StepperStep } from '../stepper';
import { Switch } from '../switch';
import { TabBar, TabBarBadge, TabBarIcon, TabBarItem, TabBarLabel, TabBarMore } from '../tab-bar';
import { Tab, TabList, Tabs } from '../tabs';
import { Tag, TagToggle } from '../tag';
import { TextField } from '../text-field';
import { toast, ToastRegion } from '../toast';
import { Timeline, TimelineItem } from '../timeline';
import { Toggle } from '../toggle';
import { ToggleGroup, ToggleGroupItem } from '../toggle-group';
import { Toolbar } from '../toolbar';
import {
  Tracker,
  TrackerBar,
  TrackerHeader,
  TrackerLabel,
  TrackerLegend,
  TrackerSummary,
} from '../tracker';
import { Timer, TimerRing } from '../timer';
import { Transfer } from '../transfer';
import { Tree, TreeNode } from '../tree';
import { Wizard, WizardStep } from '../wizard';
import { Heading, Text } from '../typography';
import { animationsEnd } from './animations';
import { atPixelRatio, inkSpan, paint } from './ink';

/**
 * Faces whose vertical metrics disagree: the space a font reserves above its
 * capitals and below its baseline differs from one face to the next, and a
 * control that centers its line box rather than its letters moves with it.
 * The last three are one face with its metrics overridden, so nothing but the
 * metrics changes.
 *
 * Every face here declares the cap height it draws. CSS reaches a face's
 * capitals only through that declaration, so a face that draws its capitals
 * taller than it declares (DejaVu Sans, hinted on Linux: 9 pixels declared, 10
 * drawn at 13 pixels) sits off by half the difference wherever it is placed.
 */
const FACES = `
  @font-face { font-family: 'Top Heavy'; src: local('Liberation Sans');
    ascent-override: 125%; descent-override: 15%; line-gap-override: 0%; }
  @font-face { font-family: 'Bottom Heavy'; src: local('Liberation Sans');
    ascent-override: 70%; descent-override: 55%; line-gap-override: 0%; }
  @font-face { font-family: 'Wide Gap'; src: local('Liberation Sans');
    line-gap-override: 40%; }
`;

const FONTS = [
  'Liberation Sans',
  'Liberation Mono',
  'Liberation Serif',
  'Top Heavy',
  'Bottom Heavy',
  'Wide Gap',
];

/**
 * A label of flat capitals: its ink is the cap height, top to baseline. The
 * text is read from its ink and the mark from its box, so what is measured is
 * where the layout puts the mark rather than how a glyph's artwork sits in it.
 */
const WORD = 'HEH';

/**
 * How a case is read when its default does not fit: a mark that is itself
 * text is read from its ink, and a word that is not a text node (the value of
 * an input) is read from the element that draws it.
 */
interface Reading {
  readonly mark?: 'box' | 'ink';
  readonly text?: string;
  /**
   * The band of the text the family centers the mark on. `cap` is the middle
   * of the capitals; `cap-ex` is the midpoint of the capitals' middle and the
   * lowercase's middle, which `docs/build-briefing.md` settles on for a mark
   * taller than the capitals beside a line of text.
   */
  readonly band?: 'cap' | 'cap-ex';
  /**
   * The frame a word is read inside. An input placed by its baseline keeps
   * the frame's height and stands a few pixels off it, across its border, so
   * it is read within the frame's inside.
   */
  readonly within?: string;
  /**
   * The word is read from the line box of the element's text rather than
   * from the element: a pill's corner is the page, not the pill's ground.
   */
  readonly range?: boolean;
}

type Case = readonly [name: string, mark: string, node: ReactNode, reading?: Reading];

const CASES: readonly Case[] = [
  ['button', '[data-part-start] svg', <Button start={<Glyph name="plus" />}>{WORD}</Button>],
  ['checkbox', '[data-part-control]', <Checkbox>{WORD}</Checkbox>],
  [
    'radio',
    '[data-part-control]',
    <RadioGroup aria-label="Probe">
      <Radio value="a">{WORD}</Radio>
    </RadioGroup>,
  ],
  ['switch', '[data-part-track]', <Switch>{WORD}</Switch>],
  ['tag', '[data-part-start] svg', <Tag start={<Glyph name="plus" />}>{WORD}</Tag>],
  /* The rule is drawn by the root's own halves, centered in it: the root's middle is the line. */
  ['divider', '[data-ui-divider]', <Divider label={WORD} />],
  ['badge', '[data-part-start] svg', <Badge start={<Glyph name="plus" />}>{WORD}</Badge>],
  [
    'link',
    '[data-part-external-icon] svg',
    /* Underlined only under the pointer: an underline is ink below the baseline. */
    <Link external href="https://example.com" underline="hover">
      {WORD}
    </Link>,
  ],
  ['inline-message', '[data-part-icon] svg', <InlineMessage tone="danger">{WORD}</InlineMessage>],
  [
    'segmented-control',
    '[data-part-icon] svg',
    <SegmentedControl aria-label="Probe" defaultValue="a">
      <Segment icon={<Glyph name="plus" />} value="a">
        {WORD}
      </Segment>
    </SegmentedControl>,
  ],
  [
    'toggle-button',
    '[data-part-start] svg',
    <ToggleButton start={<Glyph name="plus" />}>{WORD}</ToggleButton>,
  ],
  ['tag-toggle', '[data-part-indicator] svg', <TagToggle defaultSelected>{WORD}</TagToggle>],
  ['toggle', '[data-part-icon] svg', <Toggle icon={<Glyph name="plus" />}>{WORD}</Toggle>],
  [
    'toggle-group',
    '[data-part-icon] svg',
    <ToggleGroup aria-label="Probe" defaultValue={['a']}>
      <ToggleGroupItem icon={<Glyph name="plus" />} value="a">
        {WORD}
      </ToggleGroupItem>
    </ToggleGroup>,
  ],
  [
    'tab',
    '[data-part-start] svg',
    <Tabs defaultValue="a">
      <TabList aria-label="Probe">
        <Tab
          start={
            <Icon>
              <Glyph name="plus" />
            </Icon>
          }
          value="a"
        >
          {WORD}
        </Tab>
      </TabList>
    </Tabs>,
  ],
  [
    'alert',
    '[data-part-icon] svg',
    <Alert tone="info">
      <AlertContent>
        <AlertTitle>{WORD}</AlertTitle>
      </AlertContent>
    </Alert>,
  ],
  [
    'list-item',
    '[data-part-start] svg',
    <ListItem>
      <ListItemContent>
        <ListItemStart>
          <Icon>
            <Glyph name="plus" />
          </Icon>
        </ListItemStart>
        <ListItemBody>
          <ListItemLabel>{WORD}</ListItemLabel>
        </ListItemBody>
      </ListItemContent>
    </ListItem>,
  ],
  [
    'side-navigation',
    '[data-part-icon] svg',
    <SideNavigation defaultValue="a">
      <SideNavigationList>
        <SideNavigationItem value="a">
          <SideNavigationLink href="#a">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="plus" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>{WORD}</SideNavigationLabel>
          </SideNavigationLink>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>,
  ],
  [
    'fab',
    '[data-part-icon] svg',
    <Fab>
      <FabButton>
        <FabIcon>
          <Icon>
            <Glyph name="plus" />
          </Icon>
        </FabIcon>
        <FabLabel>{WORD}</FabLabel>
      </FabButton>
    </Fab>,
  ],
  [
    'fab action',
    '[data-part-action] [data-part-icon] svg',
    <Fab defaultOpen>
      <FabButton>
        <FabLabel>Create</FabLabel>
      </FabButton>
      <FabActions>
        <FabAction>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>{WORD}</FabLabel>
        </FabAction>
      </FabActions>
    </Fab>,
  ],
  /* The word against its own tag, which stands over the circle. */
  [
    'fab action in a row',
    '[data-part-action] > [data-part-label]',
    <Fab defaultOpen>
      <FabButton>
        <FabLabel>Create</FabLabel>
      </FabButton>
      <FabActions direction="start">
        <FabAction>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>{WORD}</FabLabel>
        </FabAction>
      </FabActions>
    </Fab>,
    { range: true, text: '[data-part-action] > [data-part-label] > [data-part-face]' },
  ],
  [
    'tab-bar on one line',
    '[data-part-icon] svg',
    <div style={{ inlineSize: 640 }}>
      <TabBar aria-label="Probe" position="static">
        <TabBarItem href="#a" value="a">
          <TabBarIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>{WORD}</TabBarLabel>
        </TabBarItem>
      </TabBar>
    </div>,
  ],
  [
    'tab-bar badge on one line',
    '[data-ui-badge]',
    <div style={{ inlineSize: 640 }}>
      <TabBar aria-label="Probe" position="static">
        <TabBarItem href="#a" value="a">
          <TabBarLabel>{WORD}</TabBarLabel>
          <TabBarBadge count={4} />
        </TabBarItem>
      </TabBar>
    </div>,
  ],
  [
    'tab-bar sheet row',
    '[data-part-more-list] [data-part-icon] svg',
    <TabBar aria-label="Probe" position="static">
      <TabBarMore defaultOpen>
        <TabBarItem href="#a" value="a">
          <TabBarIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>{WORD}</TabBarLabel>
        </TabBarItem>
      </TabBarMore>
    </TabBar>,
  ],
  [
    'tree',
    '[data-part-expander]',
    <Tree aria-label="Probe">
      <TreeNode label={WORD} value="a">
        <TreeNode label="Leaf" value="b" />
      </TreeNode>
    </Tree>,
  ],
  [
    'collapsible',
    '[data-part-indicator] [data-ui-icon]',
    <Collapsible>
      <CollapsibleHeader>
        <CollapsibleTrigger>{WORD}</CollapsibleTrigger>
      </CollapsibleHeader>
    </Collapsible>,
  ],
  [
    /* The control a peeking panel draws on its own: its text alone, read
       against the control's box. */
    'collapsible more',
    '[data-collapsible-more]',
    <Collapsible peek="2rem">
      <CollapsibleHeader>
        <CollapsibleTrigger>Log</CollapsibleTrigger>
      </CollapsibleHeader>
      <CollapsiblePanel>Line</CollapsiblePanel>
      <CollapsibleMore>{WORD}</CollapsibleMore>
    </Collapsible>,
    { text: '[data-collapsible-more]', range: true },
  ],
  [
    'listbox',
    '[data-part-indicator]',
    <Listbox aria-label="Probe" defaultValue="a">
      <ListboxOption value="a">
        <ListboxIndicator />
        <ListboxLabel>{WORD}</ListboxLabel>
      </ListboxOption>
    </Listbox>,
  ],
  [
    'timeline',
    '[data-part-marker]',
    <Timeline label="Probe">
      <TimelineItem title={WORD} />
    </Timeline>,
  ],
  [
    'action-bar status',
    '[data-ui-button] [data-part-label]',
    /* Wider than the bar's breakpoint, where the status and the actions share a row. */
    <div style={{ inlineSize: 440 }}>
      <ActionBar aria-label="Probe">
        <ActionBarStatus>{WORD}</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button>EEE</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </div>,
    { mark: 'ink' },
  ],
  [
    'action-bar status indicator',
    '[data-ui-button] [data-part-label]',
    /* Wider than the bar's breakpoint, where the status and the actions share a row. */
    <div style={{ inlineSize: 440 }}>
      <ActionBar aria-label="Probe">
        <ActionBarStatus>
          <StatusIndicator status="warning">{WORD}</StatusIndicator>
        </ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button>EEE</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </div>,
    { mark: 'ink', text: '[data-ui-status-indicator] [data-part-label]' },
  ],
  [
    'toolbar text',
    '[data-ui-button] svg',
    <Toolbar aria-label="Probe">
      <IconButton aria-label="Add">
        <Glyph name="plus" />
      </IconButton>
      <Text>{WORD}</Text>
    </Toolbar>,
  ],
  [
    'pagination status',
    '[data-part-next] svg',
    <Pagination count={40} defaultPage={2} messages={{ range: WORD }}>
      <PaginationPrevious />
      <PaginationStatus />
      <PaginationNext />
    </Pagination>,
  ],
  [
    'pagination page',
    '[data-part-next] svg',
    <Pagination count={40} defaultPage={2}>
      <PaginationPrevious />
      <PaginationItems />
      <PaginationNext />
    </Pagination>,
    { text: '[data-part-page]:not([aria-current="page"])' },
  ],
  [
    'select value',
    '[data-part-arrow]',
    <Select defaultValue="a">
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">{WORD}</SelectItem>
      </SelectContent>
    </Select>,
  ],
  [
    'breadcrumb',
    '[data-part-separator]',
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#a">{WORD}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>EEE</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  ],
  [
    'stepper',
    '[data-part-marker]',
    <Stepper defaultStep={0} messages={{ label: 'Probe' }}>
      <StepperList>
        <StepperStep label={WORD} />
        <StepperStep label="EEE" />
      </StepperList>
    </Stepper>,
  ],
  [
    'text field',
    '[data-part-start] svg',
    <TextField
      aria-label="Probe"
      defaultValue={WORD}
      start={
        <Icon>
          <Glyph name="plus" />
        </Icon>
      }
    />,
    { text: '[data-part-input]', within: '[data-ui-text-field]' },
  ],
  [
    'menu item',
    '[role="menuitem"] [data-part-icon]',
    <Menu defaultOpen>
      <MenuTrigger render={(props) => <Button {...props}>EEE</Button>} />
      <MenuContent>
        <MenuItem icon={<Glyph name="plus" />}>{WORD}</MenuItem>
      </MenuContent>
    </Menu>,
  ],
  [
    'menu shortcut',
    '[role="menuitem"] [data-part-shortcut]',
    <Menu defaultOpen>
      <MenuTrigger render={(props) => <Button {...props}>EEE</Button>} />
      <MenuContent>
        <MenuItem shortcut="Shift+E">{WORD}</MenuItem>
      </MenuContent>
    </Menu>,
    { mark: 'ink' },
  ],
  [
    /* A value is a flex box, which a trim does not reach: its padding alone
       made the row 30.8 pixels, the label's capitals stood at its top and
       the value's in its middle. */
    'menu meta',
    '[role="menuitem"] [data-part-meta]',
    <Menu defaultOpen>
      <MenuTrigger render={(props) => <Button {...props}>EEE</Button>} />
      <MenuContent>
        <MenuItem meta="EEE">{WORD}</MenuItem>
      </MenuContent>
    </Menu>,
    { mark: 'ink' },
  ],
  [
    'menu submenu beside a value',
    '[aria-haspopup="menu"] > [data-ui-icon]',
    <Menu defaultOpen>
      <MenuTrigger render={(props) => <Button {...props}>EEE</Button>} />
      <MenuContent>
        <Menu>
          <MenuTrigger meta="EEE">{WORD}</MenuTrigger>
          <MenuContent>
            <MenuItem>EEE</MenuItem>
          </MenuContent>
        </Menu>
      </MenuContent>
    </Menu>,
  ],
  [
    /* The count was written inside the tab's words, on their baseline: 1.1
       to 1.6 pixels under their capitals. */
    'detail panel tab count',
    '[role="tab"] [data-ui="badge"]',
    <DetailPanel layout="tabs">
      <DetailPanelTabs label="Probe" />
      <DetailPanelBody>
        <DetailPanelSection count={3} label={<span data-probe="">{WORD}</span>} name="a">
          EEE
        </DetailPanelSection>
      </DetailPanelBody>
    </DetailPanel>,
    { text: '[data-probe]', range: true },
  ],
  [
    /* The corner spanned the title and its description and stood at the
       middle of the block: a badge sat between the two lines, 8.7 to 15.7
       pixels under the title's capitals. Its words and the title's are read
       as two texts. */
    'card corner badge',
    '[data-part="actions"] [data-ui="badge"] [data-part="label"]',
    <Card>
      <CardHeader>
        <Heading level={2} size="md">
          {WORD}
        </Heading>
        <Text size="sm" tone="muted">
          EEE
        </Text>
        <CardActions>
          <Badge tone="warning">EEE</Badge>
        </CardActions>
      </CardHeader>
    </Card>,
    { mark: 'ink' },
  ],
  [
    'card corner button',
    '[data-part="actions"] [data-ui="button"] [data-part="label"]',
    <Card>
      <CardHeader>
        <Heading level={2} size="md">
          {WORD}
        </Heading>
        <Text size="sm" tone="muted">
          EEE
        </Text>
        <CardActions>
          <Button size="sm" variant="outline">
            EEE
          </Button>
        </CardActions>
      </CardHeader>
    </Card>,
    { mark: 'ink' },
  ],
  [
    /* A sentence beside a button in a run, as a status reads beside the
       action that changes it: the run centered its line box, up to 2.78
       pixels off the button's capitals. */
    'inline text beside a button',
    '[data-ui="button"] [data-part="label"]',
    <Inline>
      <Button variant="outline">EEE</Button>
      <Text size="sm">{WORD}</Text>
    </Inline>,
    { mark: 'ink' },
  ],
  [
    'alert with a description',
    '[data-part-icon] svg',
    <Alert tone="info">
      <AlertContent>
        <AlertTitle>{WORD}</AlertTitle>
        <AlertDescription>EEE</AlertDescription>
      </AlertContent>
    </Alert>,
  ],
  [
    'alert with actions',
    '[data-part-icon] svg',
    <Alert tone="warning">
      <AlertContent>
        <AlertTitle>{WORD}</AlertTitle>
      </AlertContent>
      <AlertActions>
        <Button size="sm">EEE</Button>
      </AlertActions>
    </Alert>,
  ],
  [
    /* The level is the zoom bar's own text between two icon buttons: its
       line box was centered, a pixel off their icons. */
    'media viewer zoom level',
    '[data-part="zoom-in"] svg',
    <MediaViewer
      defaultOpen
      items={[
        {
          id: 'a',
          name: 'pallet.png',
          type: 'image/png',
          src: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=',
        },
      ]}
    >
      <MediaViewerStage />
      <MediaViewerZoom />
    </MediaViewer>,
    { text: '[data-part="zoom-level"]', range: true },
  ],
  [
    'navigation menu',
    '[data-part-trigger] [data-part-indicator]',
    <NavigationMenu aria-label="Probe">
      <NavigationMenuList>
        <NavigationMenuItem value="a">
          <NavigationMenuTrigger>{WORD}</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  ],
  [
    'navigation menu link',
    '[data-part-trigger] [data-part-label]',
    <NavigationMenu aria-label="Probe">
      <NavigationMenuList>
        <NavigationMenuItem value="a">
          <NavigationMenuTrigger>EEE</NavigationMenuTrigger>
        </NavigationMenuItem>
        <NavigationMenuItem value="b">
          <NavigationMenuLink href="#b">{WORD}</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
    { mark: 'ink' },
  ],
  [
    'dialog header',
    '[data-part-close] svg',
    /* The centred dialog: a sheet draws no ✕ beside its title. */
    <Dialog defaultOpen presentation="dialog">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{WORD}</DialogTitle>
          <DialogClose />
        </DialogHeader>
      </DialogContent>
    </Dialog>,
  ],
  [
    'drawer header',
    '[data-part-close] svg',
    <Drawer defaultOpen>
      <DrawerPanel>
        <DrawerHeader>
          <DrawerTitle>{WORD}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
      </DrawerPanel>
    </Drawer>,
  ],
  [
    'drawer header back',
    '[data-part-back] svg',
    <Drawer defaultOpen>
      <DrawerPanel>
        <DrawerHeader>
          <DrawerBack />
          <DrawerTitle>{WORD}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
      </DrawerPanel>
    </Drawer>,
  ],
  [
    'drawer header actions',
    '[data-part-actions] svg',
    <Drawer defaultOpen>
      <DrawerPanel>
        <DrawerHeader>
          <DrawerTitle>{WORD}</DrawerTitle>
          <DrawerActions>
            {/* Taller than the title's line: a top-aligned part would show here. */}
            <IconButton aria-label="Add" size="lg">
              <Glyph name="plus" />
            </IconButton>
          </DrawerActions>
          <DrawerClose />
        </DrawerHeader>
      </DrawerPanel>
    </Drawer>,
  ],
  [
    'section header',
    '[data-ui-button] [data-part-label]',
    <Section>
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>{WORD}</SectionHeading>
        </SectionTitle>
        <SectionActions>
          <Button size="sm">EEE</Button>
        </SectionActions>
      </SectionHeader>
    </Section>,
    { mark: 'ink' },
  ],
  [
    'section heading beside its tags',
    '[data-ui-badge] [data-part-label]',
    <Section>
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>{WORD}</SectionHeading>
          <SectionTags>
            <Badge>EEE</Badge>
          </SectionTags>
        </SectionTitle>
      </SectionHeader>
    </Section>,
    { mark: 'ink', text: '[data-part-heading]' },
  ],
  [
    'section heading between an eyebrow and a description',
    '[data-ui-button] [data-part-label]',
    <Section>
      <SectionHeader>
        <SectionTitle>
          <SectionEyebrow>36 lines</SectionEyebrow>
          <SectionHeading>{WORD}</SectionHeading>
          <SectionDescription>Quantities follow the accepted quote.</SectionDescription>
        </SectionTitle>
        <SectionActions>
          <Button size="sm">EEE</Button>
        </SectionActions>
      </SectionHeader>
    </Section>,
    { mark: 'ink', text: '[data-part-heading]' },
  ],
  [
    'page header',
    '[data-ui-button] [data-part-label]',
    <div style={{ inlineSize: 440 }}>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>{WORD}</PageHeaderHeading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <Button>EEE</Button>
            </PageHeaderActions>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
    </div>,
    { mark: 'ink' },
  ],
  ['status dot', '[data-part-mark]', <StatusIndicator status="success">{WORD}</StatusIndicator>],
  [
    'status icon',
    '[data-part-mark] svg',
    <StatusIndicator mark="icon" status="warning">
      {WORD}
    </StatusIndicator>,
  ],
  [
    'field help',
    '[data-part-help] svg',
    <Field>
      <FieldHeader>
        <FieldLabel>{WORD}</FieldLabel>
        <FieldHelp>Probe</FieldHelp>
      </FieldHeader>
      <TextField />
    </Field>,
    { band: 'cap-ex' },
  ],
  [
    'field indicator',
    '[data-part-indicator] [data-ui-badge]',
    <Field>
      <FieldHeader>
        <FieldLabel>{WORD}</FieldLabel>
        <FieldIndicator>
          <Badge size="sm" tone="accent" variant="soft">
            Beta
          </Badge>
        </FieldIndicator>
      </FieldHeader>
      <TextField />
    </Field>,
    { text: '[data-part-header] > [data-part-label]' },
  ],
  [
    'wizard optional step',
    '[data-part-optional] [data-ui-tag]',
    <Wizard progress="none">
      <WizardStep label={WORD} name="a" optional />
      <WizardStep label="Next" name="b" />
    </Wizard>,
  ],
  [
    'transfer title',
    '[data-part-pane-header] [data-part-select-all] [data-part-control]',
    <Transfer
      aria-label="Probe"
      items={[{ key: 'a', label: 'EEE' }]}
      messages={{ source: WORD, target: 'EEE' }}
    />,
    { text: '[data-part-pane-header] [data-part-title]' },
  ],
  [
    'transfer count',
    '[data-part-pane-header] [data-part-count]',
    <Transfer
      aria-label="Probe"
      items={[{ key: 'a', label: 'EEE' }]}
      messages={{ source: WORD, target: 'EEE' }}
    />,
    { mark: 'ink', text: '[data-part-pane-header] [data-part-title]' },
  ],
  [
    'rating caption',
    '[data-part-item] svg',
    <Rating aria-label="Probe" caption={WORD} defaultValue={3} readOnly />,
  ],
  [
    'rating summary level',
    '[data-part-level-label] svg',
    <RatingSummary aria-label="Probe" counts={[9, 18, 47, 158, 1052]} />,
    { text: '[data-part-level-label] > span' },
  ],
  [
    'rating spectrum tick',
    '[data-part-tick-label] svg',
    <RatingSummary aria-label="Probe" counts={[9, 18, 47, 158, 1052]} variant="spectrum" />,
    { text: '[data-part-tick-label] > span' },
  ],
  [
    'rating spectrum bucket',
    '[data-part-bucket][data-tone="success"] [data-part-swatch]',
    <RatingSummary
      aria-label="Probe"
      counts={[9, 18, 47, 158, 1052]}
      messages={{ positive: WORD }}
      variant="spectrum"
    />,
  ],
  [
    'rating spectrum insight',
    '[data-part-insight]',
    <RatingSummary
      aria-label="Probe"
      counts={[9, 18, 47, 158, 1052]}
      messages={{ consensus: WORD }}
      variant="spectrum"
    />,
  ],
  [
    'rating spectrum figure',
    '[data-part-insight]',
    <RatingSummary aria-label="Probe" counts={[9, 18, 47, 158, 1052]} variant="spectrum" />,
    { text: '[data-part-aggregate] > [data-part-value]' },
  ],
  [
    'rating spectrum mean',
    '[data-part-mean-label]',
    <RatingSummary aria-label="Probe" counts={[9, 18, 47, 158, 1052]} variant="spectrum" />,
    { range: true, text: '[data-part-mean-label]' },
  ],
  ['toast', '[data-part-icon] svg', <ToastProbe />, { text: '[data-part-title]' }],
  /* A sheet's mark stood in the middle of its label's line box, 2 to 3
     pixels off the capitals in the distorted faces. */
  [
    'action-sheet item',
    '[data-ui-action-sheet] [data-part-icon] svg',
    <ActionSheet defaultOpen>
      <ActionSheetContent>
        <ActionSheetList>
          <ActionSheetItem icon={<Glyph name="copy" />} value="copy">
            {WORD}
          </ActionSheetItem>
        </ActionSheetList>
      </ActionSheetContent>
    </ActionSheet>,
    { text: '[data-ui-action-sheet] [data-part-label]' },
  ],
  /* The title of a floating panel stood on its line box between the grip and
     the close glyphs. */
  [
    'floating-panel close',
    '[data-ui-floating-panel] [data-part-close] svg',
    <FloatingPanel onOpenChange={() => undefined} open>
      <FloatingPanelHandle>
        <FloatingPanelTitle>{WORD}</FloatingPanelTitle>
        <FloatingPanelClose />
      </FloatingPanelHandle>
    </FloatingPanel>,
    { text: '[data-ui-floating-panel] [data-part-title]' },
  ],
  ['toast close', '[data-part-close] svg', <ToastProbe />, { text: '[data-part-title]' }],
  [
    'notification-center visual',
    '[data-part-visual]',
    <NotificationProbe />,
    { text: '[data-part-item] [data-part-title]' },
  ],
  [
    'notification-center controls',
    '[data-part-controls] > button:last-child svg',
    <NotificationProbe />,
    { text: '[data-part-item] [data-part-title]' },
  ],
  [
    'loading-overlay row',
    '[data-part-indicator] > *',
    /* A region low and wide enough for the panel to lay its parts on one row. */
    <LoadingOverlay cancellable loading messages={{ label: WORD }}>
      <div style={{ blockSize: 140, inlineSize: 420 }} />
    </LoadingOverlay>,
    { text: '[data-part-label]' },
  ],
  [
    'loading-overlay cancel',
    '[data-part-indicator] > *',
    <LoadingOverlay cancelLabel={WORD} cancellable loading messages={{ label: 'Syncing' }}>
      <div style={{ blockSize: 140, inlineSize: 420 }} />
    </LoadingOverlay>,
    { text: '[data-part-cancel]', range: true },
  ],
  [
    'saved-views trigger',
    '[data-part-trigger] > [data-ui-icon]',
    <SavedViewsProbe modified={false} />,
    { text: '[data-part-trigger] > [data-label]' },
  ],
  [
    'saved-views modified',
    '[data-part-trigger] > [data-ui-icon]',
    <SavedViewsProbe modified />,
    { range: true, text: '[data-part-modified]' },
  ],
  [
    'saved-views revert',
    '[data-part-revert] [data-ui-icon]',
    <SavedViewsProbe modified />,
    { text: '[data-part-revert] > [data-label]' },
  ],
  [
    'combobox item',
    '[data-part-item] [data-part-icon] svg',
    <Combobox defaultOpen>
      <ComboboxInput aria-label="Probe" />
      <ComboboxContent>
        <ComboboxItem icon={<Glyph name="plus" />} value="a">
          {WORD}
        </ComboboxItem>
      </ComboboxContent>
    </Combobox>,
    /* Named: a toast drawn by the case before is still leaving with the same word. */
    { text: '[data-part-item] [data-part-label]' },
  ],
  [
    'select item',
    '[data-part-item] [data-part-icon] svg',
    <Select defaultOpen>
      <SelectTrigger aria-label="Probe">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem icon={<Glyph name="plus" />} value="a">
          {WORD}
        </SelectItem>
      </SelectContent>
    </Select>,
    /* Named: a toast drawn by the case before is still leaving with the same word. */
    { text: '[data-part-item] [data-part-label]' },
  ],
  [
    'multi-select item',
    '[data-part-item] [data-part-icon] svg',
    <MultiSelect defaultOpen items={[{ label: WORD, value: 'a' }]}>
      <MultiSelectControl aria-label="Probe" />
      <MultiSelectContent>
        <MultiSelectItem icon={<Glyph name="plus" />} value="a">
          {WORD}
        </MultiSelectItem>
      </MultiSelectContent>
    </MultiSelect>,
    /* Named: a toast drawn by the case before is still leaving with the same word. */
    { text: '[data-part-item] [data-part-label]' },
  ],
  [
    'cascader node',
    '[data-part-node] [data-part-expander] svg',
    <Cascader
      aria-label="Probe"
      defaultOpen
      getChildren={(node: Probe) => node.children}
      getKey={(node: Probe) => node.id}
      getLabel={(node: Probe) => node.name}
      nodes={[{ id: 'a', name: WORD, children: [{ id: 'b', name: 'EEE' }] }]}
    />,
    { text: '[data-part-node] [data-part-label]' },
  ],
  [
    /* The reveal toggle of a clamped value: its words were loose in an
       inline flex beside the chevron. */
    'description-list',
    '[data-part-toggle] svg',
    <DescriptionList layout="stack" messages={{ reveal: WORD }} style={{ inlineSize: 200 }}>
      <DescriptionListItem>
        <DescriptionListTerm>Note</DescriptionListTerm>
        <DescriptionListDescription clamp={1}>
          pallets arrive shrink-wrapped and stacked two high, upright, scanned at the dock
        </DescriptionListDescription>
      </DescriptionListItem>
    </DescriptionList>,
  ],
  [
    'event-calendar filter',
    '[data-part="filter"] > [data-ui="icon"]:first-child svg',
    <EventCalendarProbe end messages={{ calendars: WORD }} />,
    { text: '[data-part="filter"] [data-part="label"]' },
  ],
  [
    'event-calendar today',
    '[data-part="next"] svg',
    <EventCalendarProbe end messages={{ today: WORD }} />,
    { text: '[data-part="today"]', range: true },
  ],
  [
    /* `June 2026`: capitals, figures and x-height letters, so the ink is the
       band the trim centers. October's `b` and `t` stood 1.6 pixels above the
       capitals in the mono face and read as a lift. */
    'event-calendar title',
    '[data-part="previous"]',
    <EventCalendarProbe month={6} />,
    { text: '[data-part="title"]', range: true },
  ],
  [
    'event-calendar event',
    '[data-part="event"]:not([data-bar])',
    <EventCalendarProbe />,
    { text: '[data-part="event"]:not([data-bar]) [data-part="event-title"]' },
  ],
  [
    'event-calendar bar',
    '[data-part="event"][data-bar]',
    <EventCalendarProbe />,
    { text: '[data-part="event"][data-bar] [data-part="event-title"]' },
  ],
  [
    'filter-bar field',
    '[data-part="chip-field"] svg',
    <FilterBarProbe />,
    { text: '[data-part="chip-field"] > span:not([data-ui])' },
  ],
  [
    /* The operator stands between two texts, so it is read against the value. */
    'filter-bar operator',
    '[data-part="chip-value"] [data-value]',
    <FilterBarProbe />,
    { mark: 'ink', text: '[data-part="chip-operator"] > span' },
  ],
  [
    'filter-bar value',
    '[data-part="chip-remove"] svg',
    <FilterBarProbe />,
    { text: '[data-part="chip-value"] [data-value]' },
  ],
  [
    'filter-bar sheet row label',
    '[data-part="sheet-mark"] svg',
    <FilterBarSheetProbe />,
    { text: '[data-part="sheet-label"]' },
  ],
  [
    'filter-bar sheet row value',
    '[data-part="sheet-mark"] svg',
    <FilterBarSheetProbe />,
    { text: '[data-part="sheet-value"]' },
  ],
  [
    'filter-bar sheet option',
    '[data-part="sheet-option-check"] svg',
    <FilterBarOptionProbe />,
    { text: '[data-part="sheet-option-label"]' },
  ],
  [
    'filter-bar sheet option context',
    '[data-part="sheet-option-check"] svg',
    <FilterBarOptionProbe />,
    { text: '[data-part="sheet-option-context"]' },
  ],
  [
    'message activity step',
    '[data-part="activity-step"] > :first-child',
    <MessageActivity>
      <MessageActivityStep status="complete">{WORD}</MessageActivityStep>
    </MessageActivity>,
    { text: '[data-part="activity-step"] > span:last-child' },
  ],
  [
    'message activity source',
    '[data-part="activity-step-icon"]',
    <MessageActivity>
      <MessageActivityStep icon={<Glyph name="search" />} status="pending">
        {WORD}
      </MessageActivityStep>
    </MessageActivity>,
    { text: '[data-part="activity-step"] > span:last-child' },
  ],
  [
    /* The words of a one-line bubble against the bubble: the line box was
       centered, and each face put its capitals elsewhere in it. */
    'message bubble',
    '[data-part="content"]',
    <Message>
      <MessageBody>
        <Bubble>
          <BubbleContent>{WORD}</BubbleContent>
        </Bubble>
      </MessageBody>
    </Message>,
    { text: '[data-part="content"]', range: true },
  ],
  [
    /* Three lines: the capitals of the first and the baseline of the last
       stand as far from the bubble's edges as each other. */
    'message bubble lines',
    '[data-part="content"]',
    <div style={{ inlineSize: 72 }}>
      <Message>
        <MessageBody>
          <Bubble>
            <BubbleContent>{`${WORD} ${WORD} ${WORD}`}</BubbleContent>
          </Bubble>
        </MessageBody>
      </Message>
    </div>,
    { text: '[data-part="content"]', range: true },
  ],
  [
    /* The hour on the words' line kept the bubble one line deep under the
       baseline: more room under the words than over them. */
    'message bubble with meta',
    '[data-part="content"]',
    <Message align="end" status="read">
      <MessageBody>
        <Bubble>
          <BubbleContent>
            <span data-probe="">{WORD}</span>
            <BubbleMeta>
              <MessageTime dateTime="2026-09-30T10:02">EEE</MessageTime>
              <MessageReceipt />
            </BubbleMeta>
          </BubbleContent>
        </Bubble>
      </MessageBody>
    </Message>,
    { text: '[data-probe]', range: true },
  ],
  [
    'message meta',
    '[data-part="receipt"] [data-ui="icon"]',
    <Message align="end" status="delivered">
      <MessageBody>
        <Bubble>
          <BubbleContent>
            EEE
            <BubbleMeta>
              <MessageTime dateTime="2026-09-30T10:02">{WORD}</MessageTime>
              <MessageReceipt />
            </BubbleMeta>
          </BubbleContent>
        </Bubble>
      </MessageBody>
    </Message>,
    { text: '[data-part="time"]', range: true },
  ],
  [
    /* The hour is a smaller text on the words' last line: the two share the
       middle of their capitals. Read inside the meta, the line it opens: the
       hour's own box is one em of a smaller type, and a face with a deep
       descent puts the capitals' tops above it. */
    'message meta words',
    '[data-part="meta"]',
    <Message align="end" status="delivered">
      <MessageBody>
        <Bubble>
          <BubbleContent>
            <span data-probe="">{WORD}</span>
            <BubbleMeta>
              <MessageTime dateTime="2026-09-30T10:02">EEE</MessageTime>
            </BubbleMeta>
          </BubbleContent>
        </Bubble>
      </MessageBody>
    </Message>,
    { mark: 'ink', text: '[data-probe]', range: true },
  ],
  [
    'message versions',
    '[data-part="version-next"] svg',
    <Message messages={{ versionLabel: WORD }} versionCount={3}>
      <MessageBody>
        <Bubble>
          <BubbleContent>EEE</BubbleContent>
        </Bubble>
        <MessageFooter>
          <MessageVersions />
        </MessageFooter>
      </MessageBody>
    </Message>,
    { text: '[data-part="version-label"]' },
  ],
];

/** A node of the cascader probe: a word with one child, so the node draws its expander. */
interface Probe {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Probe[];
}

let style: HTMLStyleElement;

beforeAll(async () => {
  style = document.createElement('style');
  style.textContent = FACES;
  document.head.append(style);
  await Promise.all(FONTS.map((font) => document.fonts.load(`13px '${font}'`, WORD)));
});

afterAll(() => {
  style.remove();
  withFace(null);
});

describe.each(CASES)('the text of a %s beside its mark', (...entry) => {
  /* `each` types every position of a tuple as the union of all of them. */
  const [, mark, node, reading = {}] = entry as unknown as Case;

  it.each(FONTS)('shares one ink center with the mark in %s', async (font) => {
    /* On the document, not on a wrapper: a menu, a dialog and a drawer render
       into a portal outside the tree that declared them. */
    withFace(font);
    const { baseElement: container } = render(<div style={{ padding: 16 }}>{node}</div>);

    /* A toast, a menu and a dialog enter with a motion; the rest is still. */
    await expect.poll(() => container.querySelector(mark)).not.toBeNull();
    await animationsEnd();

    const offset = await atPixelRatio(2, () =>
      measured(async () => {
        const painted = await paint();
        const word = reading.text ? container.querySelector(reading.text)! : null;
        const area = word ? textBox(word, reading.range) : wordBox(container);
        const text = inkSpan(
          painted,
          reading.within ? inside(area, container, reading.within) : area,
        );
        const box = container.querySelector(mark)!.getBoundingClientRect();
        const center =
          reading.mark === 'ink' ? inkSpan(painted, box).center : (box.top + box.bottom) / 2;

        /* The middle of the lowercase sits below the middle of the capitals by
         half of what the capitals are taller. */
        const lowered = reading.band === 'cap-ex' ? bandOffset(word ?? container) : 0;

        return Number((center - text.center - lowered).toFixed(2));
      }),
    );

    /* The browser draws each line of text on a whole pixel, so a word is up to
       half a pixel off where its layout puts it: once against a box, twice
       against another word. The ink is read with the rows at its edges counted
       for the share they cover, which is good to a few hundredths. */
    const limit = (reading.mark === 'ink' ? 1 : 0.5) + 0.05;

    expect(Math.abs(offset), `offset ${String(offset)}`).toBeLessThanOrEqual(limit);
  });
});

/**
 * Text against text (guide cases 4 and 6): under integer emphasis the currency
 * code and the cents are a step smaller than the whole units, and all three
 * stand on one baseline. Capitals and digits end at the baseline, so the
 * bottom of their ink is the baseline each part was drawn on, rounded to the
 * pixel the browser chose for it. The value has no group separator, whose
 * comma would reach below the line.
 */
describe('the parts of an amount', () => {
  it.each(FONTS)('stand on one baseline in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div style={{ padding: 16 }}>
        <Amount value={406.9} currency="USD" currencyDisplay="code" size="xl" emphasis="integer" />
      </div>,
    );

    const offsets = await atPixelRatio(2, async () => {
      const painted = await paint();
      const bottom = (part: string) =>
        inkSpan(painted, container.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect())
          .bottom;
      const integer = bottom('integer');

      return [bottom('currency') - integer, bottom('fraction') - integer];
    });

    for (const offset of offsets) {
      expect(Math.abs(offset), `offset ${offset.toFixed(2)}`).toBeLessThanOrEqual(1.05);
    }
  });
});

/**
 * Text against text (guide case 4): an instant written inside a sentence sits
 * on the sentence's baseline. The clipped full date is out of the flow and
 * moves nothing. "Mar 12" and "PAID" are capitals and digits, which end at the
 * baseline.
 */
describe('an instant inside a sentence', () => {
  it.each(FONTS)('stands on the baseline of its sentence in %s', async (font) => {
    withFace(font);
    const instant = Date.UTC(2026, 2, 12, 6);
    const { container } = render(
      <div style={{ padding: 16, fontSize: 20 }}>
        <span data-testid="words">PAID</span>{' '}
        <RelativeTime value={instant} now={instant} absoluteAfter={0} live={false} />
      </div>,
    );

    const offset = await atPixelRatio(2, async () => {
      const painted = await paint();
      const bottom = (selector: string) =>
        inkSpan(painted, container.querySelector(selector)!.getBoundingClientRect()).bottom;

      return bottom('[data-ui="relative-time"]') - bottom('[data-testid="words"]');
    });

    expect(Math.abs(offset), `offset ${offset.toFixed(2)}`).toBeLessThanOrEqual(1.05);
  });
});

/**
 * Text against text (guide cases 4 and 6): each digit column of a rolling
 * number is an inline block whose invisible resting glyph sets its baseline.
 * The drawn digits stand on the baseline of the words beside them. "980" has
 * no separator, whose comma would reach below the line.
 */
describe('the columns of a rolling number', () => {
  it.each(FONTS)('stand on the baseline of their sentence in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div style={{ padding: 16, fontSize: 20 }}>
        <span data-testid="words">PAID</span> <RollingNumber value={980} animated={false} />
      </div>,
    );

    const offset = await atPixelRatio(2, async () => {
      const painted = await paint();
      const bottom = (selector: string) =>
        inkSpan(painted, container.querySelector(selector)!.getBoundingClientRect()).bottom;

      return bottom('[data-part="number"]') - bottom('[data-testid="words"]');
    });

    expect(Math.abs(offset), `offset ${offset.toFixed(2)}`).toBeLessThanOrEqual(1.05);
  });
});

/**
 * Text against text (guide cases 4 and 6): a sensitive value is an inline
 * block whose value keeps its box while hidden, so once revealed its digits
 * stand on the baseline of the words beside it, and the words after it do
 * not move.
 */
describe('a sensitive value inside a sentence', () => {
  it.each(FONTS)('stands on the baseline of its sentence in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div style={{ padding: 16, fontSize: 20 }}>
        <span data-testid="words">PAID</span>{' '}
        <Sensitive label="balance" defaultRevealed>
          <span data-testid="value">980</span>
        </Sensitive>
      </div>,
    );

    const offset = await atPixelRatio(2, async () => {
      const painted = await paint();
      const bottom = (selector: string) =>
        inkSpan(painted, container.querySelector(selector)!.getBoundingClientRect()).bottom;

      return bottom('[data-testid="value"]') - bottom('[data-testid="words"]');
    });

    expect(Math.abs(offset), `offset ${offset.toFixed(2)}`).toBeLessThanOrEqual(1.05);
  });
});

/**
 * Text against text and mark against text (guide cases 4 and 1): a timer's
 * digits stand on the baseline of the sentence it sits in, and its ring is
 * centred on the digits' ink, not on the line box.
 */
describe('a timer with a ring inside a sentence', () => {
  it.each(FONTS)('keeps the baseline and centres the ring in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div
        style={{ padding: 16, fontSize: 20, '--slotted-tone-accent-text': '#000' } as CSSProperties}
      >
        <span data-testid="words">PAID</span>{' '}
        <Timer duration={300_000} defaultRunning={false}>
          <TimerRing />
        </Timer>
      </div>,
    );

    const [baseline, centre] = await atPixelRatio(2, async () => {
      const painted = await paint();
      const ink = (selector: string) =>
        inkSpan(painted, container.querySelector(selector)!.getBoundingClientRect());
      const value = ink('[data-part="value"]');
      const ring = ink('[data-part="ring"]');

      return [
        value.bottom - ink('[data-testid="words"]').bottom,
        (ring.top + ring.bottom) / 2 - (value.top + value.bottom) / 2,
      ];
    });

    expect(Math.abs(baseline), `baseline ${baseline.toFixed(2)}`).toBeLessThanOrEqual(1.05);
    expect(Math.abs(centre), `ring ${centre.toFixed(2)}`).toBeLessThanOrEqual(1.05);
  });
});

/**
 * A swipe action stacks its icon over its word, so the two are read as one
 * figure: the air over the icon and the air under the capitals are equal, and
 * one middle runs through both.
 */
describe('the icon and the word of a swipe action', () => {
  it.each(FONTS)('stand in the middle of the action in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div style={{ padding: 16, inlineSize: 360 }}>
        <List variant="ruled">
          <ListItem size="lg">
            <ListItemContent>Row</ListItemContent>
            <ListItemActions>More</ListItemActions>
            <ListItemSwipe defaultOpen>
              <ListItemSwipeAction>
                <Glyph name="trash" />
                {WORD}
              </ListItemSwipeAction>
              <ListItemSwipeAction aria-label="Pin">
                <Icon>
                  <Glyph name="pin" />
                </Icon>
              </ListItemSwipeAction>
            </ListItemSwipe>
          </ListItem>
        </List>
      </div>,
    );
    await animationsEnd();

    const [block, inline, alone] = await atPixelRatio(2, async () => {
      const painted = await paint();
      const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
      const pin = box('[data-part="swipe-action"]:last-child');
      const mark = box('[data-part="swipe-action"]:last-child svg');
      const action = box('[data-part="swipe-action"]');
      const icon = box('[data-part="swipe-action"] svg');
      const word = wordBox(container);
      const air = [icon.top - action.top, action.bottom - inkSpan(painted, word).bottom];

      return [
        air[0]! - air[1]!,
        icon.left + icon.right - (word.left + word.right),
        mark.top + mark.bottom - (pin.top + pin.bottom),
      ];
    });

    expect(Math.abs(block), `air ${block.toFixed(2)}`).toBeLessThanOrEqual(1.05);
    expect(Math.abs(inline / 2), `middle ${inline.toFixed(2)}`).toBeLessThanOrEqual(0.55);
    expect(Math.abs(alone / 2), `icon alone ${alone.toFixed(2)}`).toBeLessThanOrEqual(0.55);
  });
});

/**
 * Text against text (guide case 4): the label of a tracker and its summary
 * stand on one baseline, even when the application draws the label larger,
 * and the words of the legend start and end where the bar does. "HEH" and
 * "980" are capitals and digits, which end at the baseline.
 */
describe('the header and legend of a tracker', () => {
  const items = Array.from({ length: 30 }, (_, index) => ({
    key: String(index),
    status: 'success' as const,
    label: String(index),
  }));

  it.each(FONTS)('stand on the baseline and the ends of the bar in %s', async (font) => {
    withFace(font);
    const { container } = render(
      <div style={{ padding: 16, inlineSize: 320 }}>
        <Tracker items={items}>
          <TrackerHeader>
            <TrackerLabel style={{ fontSize: 20 }}>HEH</TrackerLabel>
            <TrackerSummary>980</TrackerSummary>
          </TrackerHeader>
          <TrackerBar />
          <TrackerLegend start="HEH" end="HEH" />
        </Tracker>
      </div>,
    );

    const [baseline, start, end] = await atPixelRatio(2, async () => {
      const painted = await paint();
      const bottom = (part: string) =>
        inkSpan(painted, container.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect())
          .bottom;
      const legend = container.querySelectorAll('[data-part="legend"] > span');
      const cells = container.querySelectorAll('[data-part="cell"]');

      return [
        bottom('summary') - bottom('label'),
        textBox(legend[0]!, true).left - cells[0]!.getBoundingClientRect().left,
        cells[cells.length - 1]!.getBoundingClientRect().right - textBox(legend[1]!, true).right,
      ];
    });

    expect(Math.abs(baseline!), `baseline ${baseline!.toFixed(2)}`).toBeLessThanOrEqual(1.05);
    expect(Math.abs(start!), `start ${start!.toFixed(2)}`).toBeLessThanOrEqual(0.5);
    expect(Math.abs(end!), `end ${end!.toFixed(2)}`).toBeLessThanOrEqual(0.5);
  });
});

/**
 * A measure read again, on a later frame, while it is not a number. A capture
 * taken before the frame that paints the word holds no ink in the word's box,
 * and the ink then reads `NaN`: it happened once on CI, with every browser
 * file running at the same time, and never alone. A word that is never painted
 * still fails, on the last reading.
 */
async function measured(read: () => Promise<number>): Promise<number> {
  let value = await read();
  for (let attempt = 1; attempt < 4 && Number.isNaN(value); attempt += 1) {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    value = await read();
  }

  return value;
}

/**
 * Where the word's ink is read: the part that holds it, which stands on the
 * control's own ground. The line box of the word reaches past a filled
 * control in a face with a deep descent, and its corner is then the page
 * rather than the ground the ink is painted on. A word with no part of its
 * own (a link) is read from its line box. The live region is passed over: it
 * holds the title of a toast for seconds after the case that showed it.
 */
function wordBox(container: HTMLElement): DOMRect {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const announced = node.parentElement?.closest('[data-slotted-live-announcer]');
    if (node.textContent?.includes(WORD) && !announced) {
      const part = node.parentElement?.closest('[data-part-label], [data-part-text]');
      if (part) return part.getBoundingClientRect();

      const range = document.createRange();
      range.selectNodeContents(node);

      return range.getBoundingClientRect();
    }
  }

  throw new Error(`No text node holds "${WORD}"`);
}

/** The element's box, or the line box of its text when `range` is set. */
function textBox(element: Element, range = false): DOMRect {
  if (!range) return element.getBoundingClientRect();

  const text = document.createRange();
  text.selectNodeContents(element);

  return text.getBoundingClientRect();
}

/** A word's box cut to the inside of its frame, a pixel clear of the border. */
function inside(area: DOMRect, scope: HTMLElement, frame: string): DOMRect {
  const element = scope.querySelector(frame)!;
  const outer = element.getBoundingClientRect();
  const edge = parseFloat(getComputedStyle(element).borderTopWidth) + 1;
  const top = Math.max(area.top, outer.top + edge);
  const bottom = Math.min(area.bottom, outer.bottom - edge);

  return new DOMRect(area.left, top, area.width, bottom - top);
}

/** Sets every face token the families read, and the inherited face, on the document. */
function withFace(font: string | null): void {
  const root = document.documentElement.style;
  for (const property of [
    '--slotted-control-font-family',
    '--slotted-font-family-heading',
    '--slotted-font-family-sans',
    'font-family',
  ]) {
    if (font === null) root.removeProperty(property);
    else root.setProperty(property, `'${font}'`);
  }
}

/**
 * The view in use named in capitals; `modified` sets the grid off the view, so
 * the mark, the word and Revert appear, each word in capitals too.
 */
function SavedViewsProbe({ modified }: { modified: boolean }) {
  const view = emptyGridView();
  const current = modified ? { ...view, density: 'compact' as const } : view;

  return (
    <SavedViews
      aria-label="Probe"
      builtIn={view}
      current={current}
      defaultState={{
        activeId: 'a',
        defaultId: null,
        views: [{ id: 'a', name: WORD, view: serializeGridView(view) }],
      }}
      messages={{ modified: WORD, revert: WORD }}
    />
  );
}

/** One unread notification whose title is the word, with its tone's glyph. */
function NotificationProbe() {
  return (
    <NotificationCenter
      items={[
        { key: 'a', read: false, time: '2026-09-17T09:55:00Z', title: WORD, tone: 'success' },
      ]}
      now={Date.parse('2026-09-17T10:20:00Z')}
      timeZone="UTC"
    />
  );
}

/** A toast is shown by a call, not by markup: the probe shows one and clears it. */
function ToastProbe() {
  useEffect(() => {
    toast.show({ duration: 60_000, title: WORD, tone: 'success' });

    return () => toast.clear();
  }, []);

  /* At the top: the capture starts where the frame does, and its foot is out of it. */
  return <ToastRegion placement="top" />;
}

/** A quarter of the capitals' height over the lowercase's, in the label's face. */
function bandOffset(scope: Element): number {
  const label = scope.querySelector('[data-part-label]') ?? scope;
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;inline-size:0;block-size:1cap;';
  label.append(probe);
  const cap = probe.getBoundingClientRect().height;
  probe.style.blockSize = '1ex';
  const ex = probe.getBoundingClientRect().height;
  probe.remove();

  return (cap - ex) / 4;
}

/**
 * A month with one timed event and one all-day bar, both titled with the probe
 * word. The test window is 412 pixels wide and the ink is read from what it
 * paints, so `end` pulls the 600-pixel calendar left until its end edge, where
 * the navigation and the filter stand, is inside the window.
 */
function EventCalendarProbe({
  end = false,
  messages,
  month = 10,
}: {
  end?: boolean;
  messages?: Record<string, string>;
  month?: number;
}) {
  const day = plainDate(2026, 10, 14);

  return (
    <div style={{ inlineSize: 600, marginInlineStart: end ? -220 : 0 }}>
      <EventCalendar
        aria-label="Probe"
        calendars={[
          { key: 'a', label: 'A', color: 1 },
          { key: 'b', label: 'B', color: 2 },
        ]}
        defaultDate={plainDate(2026, month, 14)}
        events={[
          {
            id: 'timed',
            title: WORD,
            calendar: 'a',
            start: plainDateTime(day, { hour: 9, minute: 0, second: 0 }),
            end: plainDateTime(day, { hour: 10, minute: 0, second: 0 }),
          },
          {
            id: 'bar',
            title: WORD,
            calendar: 'b',
            start: plainDate(2026, 10, 6),
            end: plainDate(2026, 10, 8),
          },
        ]}
        locale="en-US"
        messages={messages}
      />
    </div>
  );
}

/** The sheet of a filter bar, open on one row whose name and value are the probe word. */
function FilterBarSheetProbe() {
  return (
    <FilterBar
      defaultOpen
      defaultValue={{ join: 'and', rules: [{ field: 'status', filter: setFilter(['a']) }] }}
      fields={[{ key: 'status', kind: 'set', label: WORD, options: [{ label: WORD, value: 'a' }] }]}
      presentation="sheet"
    />
  );
}

/** One chosen option of the sheet's list, its name and its context the probe word. */
function FilterBarOptionProbe() {
  return (
    <div data-part="sheet-list" data-part-sheet-list="" data-ui="filter-bar" data-ui-filter-bar="">
      <FilterBarSheetOption
        chosen
        context={WORD}
        label={WORD}
        onPress={() => undefined}
        role="radio"
      />
    </div>
  );
}

/** A filter bar with one condition whose field, operator and value read the probe word. */
function FilterBarProbe() {
  /* Wide enough for the operator's own segment; the chip stands inside the 412-pixel window. */
  return (
    <div style={{ inlineSize: 800 }}>
      <FilterBar
        defaultValue={{ join: 'and', rules: [{ field: 'status', filter: setFilter(['a']) }] }}
        fields={[
          {
            icon: 'circle',
            key: 'status',
            kind: 'set',
            label: WORD,
            options: [{ label: WORD, value: 'a' }],
          },
        ]}
        presentation="builder"
        messages={{ operators: { anyOf: WORD } }}
      />
    </div>
  );
}
