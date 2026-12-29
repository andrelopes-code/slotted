import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import { Button } from '../button';
import { Glyph, Icon } from '../icon';
import type { GlyphName } from '../icon';
import { Stack } from '../stack';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '../tab-bar';
import { createToaster, ToastRegion } from '../toast';
import { Text } from '../typography';
import { VisuallyHidden } from '../visually-hidden';
import { Fab } from './fab';
import { FabAction, FabActions } from './fab-actions';
import { FabBackToTop } from './fab-back-to-top';
import { FabButton } from './fab-button';
import { FabDefaultsProvider } from './fab-defaults';
import { REACT_FAB_DOCS, REACT_FAB_TOKENS } from './fab.docs';
import { FabBadge, FabGroup, FabIcon, FabLabel } from './fab-parts';
import type {
  FabButtonProps,
  FabPlacement,
  FabProps,
  FabShape,
  FabSize,
  FabTone,
} from './fab.types';
import { useFabClearance } from './use-fab-clearance';

interface Kind {
  label: string;
  glyph: GlyphName;
}

const KINDS: Kind[] = [
  { label: 'Import file', glyph: 'upload' },
  { label: 'Invoice', glyph: 'file-text' },
  { label: 'Order', glyph: 'inbox' },
];
const SCREENS: (Kind & { value: string; action: Kind })[] = [
  {
    value: 'orders',
    label: 'Orders',
    glyph: 'inbox',
    action: { label: 'New order', glyph: 'plus' },
  },
  {
    value: 'notes',
    label: 'Notes',
    glyph: 'file-text',
    action: { label: 'Write', glyph: 'pencil' },
  },
  {
    value: 'files',
    label: 'Files',
    glyph: 'file',
    action: { label: 'Upload a file', glyph: 'upload' },
  },
];
const PLACEMENTS: FabPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
  'center-start',
  'center-center',
  'center-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
];
const ORDERS = Array.from({ length: 24 }, (_, index) => `NW-${20418 + index * 13}`);

const BRAND = {
  '--slotted-fab-background': 'var(--slotted-surface-inverse)',
  '--slotted-fab-color': 'var(--slotted-text-inverse)',
  '--slotted-fab-glow-color': 'transparent',
  '--slotted-fab-radius': 'var(--slotted-radius-lg)',
  '--slotted-fab-size': '64px',
} as CSSProperties;

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_FAB_DOCS.fab.scenes, {
    basic: Basic,
    tasks: Tasks,
    actions: Actions,
    directions: Directions,
    'hide-on-scroll': HideOnScroll,
    visible: Visible,
    swap: Swap,
    progress: Progress,
    loading: Loading,
    badge: WithBadge,
    shortcut: Shortcut,
    movable: Movable,
    'back-to-top': BackToTop,
    group: Group,
    toast: WithToast,
    clearance: Clearance,
    pane: Pane,
    placements: Placements,
    sizes: Sizes,
    tones: Tones,
    shapes: Shapes,
    states: States,
    links: Links,
    controlled: Controlled,
    custom: Custom,
    defaults: Defaults,
  }) as never;

const meta = {
  title: 'Components/Fab',
  component: Fab,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Fab',
        description: 'The main action of a screen, floating in a corner over the content.',
        framework: 'React',
        ...REACT_FAB_DOCS.fab,
        tokens: REACT_FAB_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof Fab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  parameters: scenario('basic'),
  render: () => (
    <Phone>
      <Orders />
      <Single />
    </Phone>
  ),
};

export const Tasks: Story = {
  parameters: scenario('tasks'),
  render: function Render() {
    const [toaster] = useState(() => createToaster());

    return (
      <Box size="tall">
        <Menu scrim onAction={(label) => toaster.show({ title: `${label} created` })} />
        <ToastRegion attach="inline" toaster={toaster} />
      </Box>
    );
  },
};

export const Actions: Story = {
  parameters: scenario('actions'),
  render: () => (
    <Phone>
      <Orders />
      <Menu scrim />
    </Phone>
  ),
};

export const Directions: Story = {
  parameters: scenario('directions'),
  render: () => (
    <Phone>
      <Orders />
      <Menu direction="start" />
    </Phone>
  ),
};

export const HideOnScroll: Story = {
  parameters: scenario('hide-on-scroll'),
  render: () => (
    <Phone>
      <Orders />
      <Single hideOnScroll label="New alert" />
    </Phone>
  ),
};

export const Visible: Story = {
  parameters: scenario('visible'),
  render: function Render() {
    const [selecting, setSelecting] = useState(false);

    return (
      <Phone>
        <div className="slotted-demo-page">
          <Button onClick={() => setSelecting(!selecting)}>{selecting ? 'Done' : 'Select'}</Button>
        </div>
        <Orders />
        <Single glyph="pencil" label="Write" visible={!selecting} />
      </Phone>
    );
  },
};

export const Swap: Story = {
  parameters: scenario('swap'),
  render: function Render() {
    const [value, setValue] = useState('orders');
    const { action } = SCREENS.find((screen) => screen.value === value) ?? SCREENS[0]!;

    return (
      <Phone>
        <Orders />
        <Single {...action} />
        <Screens value={value} onChange={setValue} />
      </Phone>
    );
  },
};

export const Progress: Story = {
  parameters: scenario('progress'),
  render: function Render() {
    const [progress, setProgress] = useState<number | null>(null);
    const running = progress !== null && progress < 100;

    useEffect(() => {
      if (!running) return undefined;

      const timer = setInterval(() => {
        setProgress((current) => Math.min(100, (current ?? 0) + 5));
      }, 150);

      return () => clearInterval(timer);
    }, [running]);

    return (
      <Phone>
        <Orders />
        <Single
          button={{ onClick: () => setProgress(0), progress }}
          glyph="upload"
          label="Upload a photo"
        />
      </Phone>
    );
  },
};

export const Loading: Story = {
  parameters: scenario('loading'),
  render: function Render() {
    const [loading, setLoading] = useState(false);

    function handleRefresh() {
      setLoading(true);
      setTimeout(() => setLoading(false), 2400);
    }

    return (
      <Phone>
        <Orders />
        <Single button={{ loading, onClick: handleRefresh }} glyph="rotate-cw" label="Refresh" />
      </Phone>
    );
  },
};

export const WithBadge: Story = {
  parameters: scenario('badge'),
  render: function Render() {
    const [count, setCount] = useState(3);

    return (
      <Phone>
        <div className="slotted-demo-page">
          <Button onClick={() => setCount(count + 1)}>Add a product</Button>
        </div>
        <Fab extended={false} position="sticky">
          <FabButton onClick={() => setCount(0)}>
            <Mark glyph="inbox" label="Review order" />
            <FabBadge count={count}>
              <VisuallyHidden>items</VisuallyHidden>
            </FabBadge>
          </FabButton>
        </Fab>
      </Phone>
    );
  },
};

export const Shortcut: Story = {
  parameters: scenario('shortcut'),
  render: () => (
    <Phone>
      <Orders />
      <Single button={{ shortcut: 'c' }} extended={false} glyph="pencil" label="Compose" />
    </Phone>
  ),
};

export const Movable: Story = {
  parameters: scenario('movable'),
  render: () => (
    <Phone>
      <Orders />
      <Single extended={false} glyph="mic" label="Talk to dispatch" movable />
    </Phone>
  ),
};

export const BackToTop: Story = {
  parameters: scenario('back-to-top'),
  render: () => (
    <Phone>
      <Orders />
      <Fab position="sticky">
        <FabBackToTop />
        <FabButton>
          <Mark glyph="download" label="Export" />
        </FabButton>
      </Fab>
    </Phone>
  ),
};

export const Group: Story = {
  parameters: scenario('group'),
  render: () => (
    <Phone>
      <Orders />
      <Fab position="sticky" shape="rounded" tone="surface">
        <FabGroup aria-label="Help">
          <FabButton>
            <Mark glyph="circle-question" label="Guide" />
          </FabButton>
          <FabButton>
            <Mark glyph="play" label="Tour" />
          </FabButton>
        </FabGroup>
      </Fab>
    </Phone>
  ),
};

export const WithToast: Story = {
  parameters: scenario('toast'),
  render: function Render() {
    const [toaster] = useState(() => createToaster());

    return (
      <Box size="tall">
        <Single
          button={{ onClick: () => toaster.show({ title: 'Task finished' }) }}
          glyph="check"
          label="Finish"
        />
        <ToastRegion attach="inline" toaster={toaster} />
      </Box>
    );
  },
};

export const Clearance: Story = {
  parameters: scenario('clearance'),
  render: function Render() {
    const clearance = useFabClearance();

    return (
      <Phone>
        <div className="slotted-demo-page">
          <Text>The button takes {clearance} pixels at the end of this list.</Text>
        </div>
        <Orders />
        <Single label="Add a line" />
      </Phone>
    );
  },
};

export const Pane: Story = {
  parameters: scenario('pane'),
  render: () => (
    <div className="slotted-demo-grid" data-columns="2">
      <Phone>
        <Orders />
        <Single glyph="pencil" label="Write" />
      </Phone>
      <div className="slotted-demo-page">
        <Text>The detail keeps its own corner.</Text>
      </div>
    </div>
  ),
};

export const Placements: Story = {
  parameters: scenario('placements'),
  render: () => (
    <Box size="tall">
      {PLACEMENTS.map((placement) => (
        <Single
          extended={false}
          key={placement}
          label={placement}
          placement={placement}
          tone="surface"
        />
      ))}
    </Box>
  ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => (
    <Stack gap={6}>
      {(['sm', 'md', 'lg'] satisfies FabSize[]).map((size) => (
        <Box key={size}>
          <Single size={size} />
        </Box>
      ))}
    </Stack>
  ),
};

export const Tones: Story = {
  parameters: scenario('tones'),
  render: () => (
    <Stack gap={6}>
      {(['accent', 'secondary', 'surface'] satisfies FabTone[]).map((tone) => (
        <Box key={tone}>
          <Single glyph="pencil" label="Compose" tone={tone} />
        </Box>
      ))}
    </Stack>
  ),
};

export const Shapes: Story = {
  parameters: scenario('shapes'),
  render: () => (
    <Stack gap={6}>
      {(['full', 'rounded'] satisfies FabShape[]).map((shape) => (
        <Box key={shape}>
          <Single shape={shape} />
          <Single extended={false} placement="bottom-start" shape={shape} />
        </Box>
      ))}
    </Stack>
  ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <Stack gap={6}>
      {[{}, { loading: true }, { progress: 62 }, { disabled: true }].map((button) => (
        <Box key={JSON.stringify(button)}>
          <Single button={button} glyph="upload" label="Upload" />
          <Single
            button={button}
            extended={false}
            glyph="upload"
            label="Upload"
            placement="bottom-start"
          />
        </Box>
      ))}
    </Stack>
  ),
};

export const Links: Story = {
  parameters: scenario('links'),
  render: () => (
    <Phone>
      <Orders />
      <Single button={{ href: '#price-list' }} glyph="download" label="Price list" />
    </Phone>
  ),
};

export const Controlled: Story = {
  parameters: scenario('controlled'),
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState('nothing yet');

    return (
      <Phone>
        <div className="slotted-demo-page">
          <Button onClick={() => setOpen(true)}>Receive a delivery</Button>
          <Text>Last change: {reason}</Text>
        </div>
        <Menu
          open={open}
          openOnHover
          onOpenChange={(next, request) => {
            setOpen(next);
            setReason(request.reason);
          }}
        />
      </Phone>
    );
  },
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => (
    <Box>
      <Single glyph="pencil" label="Sketch" style={BRAND} />
    </Box>
  ),
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  render: () => (
    <FabDefaultsProvider shape="rounded" tone="surface">
      <Stack gap={6}>
        <Box>
          <Single />
        </Box>
        <Box>
          <Single glyph="pencil" label="Compose" tone="accent" />
        </Box>
      </Stack>
    </FabDefaultsProvider>
  ),
};

/** The width of a phone, with a screen that scrolls in it. */
function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="slotted-demo-measure">
      <div
        className="slotted-demo-viewport"
        data-layout="page"
        data-scroll=""
        data-size="tall"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}

/** A box that stands in for the screen: the button and a toast hold its edges. */
function Box({ children, size = 'layer' }: { children: ReactNode; size?: 'layer' | 'tall' }) {
  return (
    <div className="slotted-demo-measure">
      <div className="slotted-demo-viewport" data-layout="page" data-size={size}>
        {children}
      </div>
    </div>
  );
}

function Orders() {
  return (
    <div className="slotted-demo-page">
      {ORDERS.map((order) => (
        <Text key={order}>Order {order}</Text>
      ))}
    </div>
  );
}

interface SingleProps extends FabProps {
  button?: Omit<FabButtonProps, 'children'>;
  glyph?: GlyphName;
  label?: string;
}

function Single({ button, glyph = 'plus', label = 'New order', ...props }: SingleProps) {
  return (
    <Fab position="sticky" {...props}>
      <FabButton {...button}>
        <Mark glyph={glyph} label={label} />
      </FabButton>
    </Fab>
  );
}

interface MenuProps extends FabProps {
  direction?: 'start';
  scrim?: boolean;
  onAction?: (label: string) => void;
}

function Menu({ direction, scrim, onAction, ...props }: MenuProps) {
  return (
    <Fab position="sticky" {...props}>
      <FabButton>
        <Mark glyph="plus" label="Create" />
      </FabButton>
      <FabActions direction={direction} scrim={scrim}>
        {KINDS.map(({ label, glyph }) => (
          <FabAction key={label} onClick={() => onAction?.(label)}>
            <Mark glyph={glyph} label={label} />
          </FabAction>
        ))}
      </FabActions>
    </Fab>
  );
}

function Mark({ glyph, label }: Kind) {
  return (
    <>
      <FabIcon>
        <Icon>
          <Glyph name={glyph} />
        </Icon>
      </FabIcon>
      <FabLabel>{label}</FabLabel>
    </>
  );
}

function Screens({ value, onChange }: { value?: string; onChange?: (value: string) => void }) {
  return (
    <TabBar
      aria-label="Northwind"
      defaultValue={value === undefined ? 'orders' : undefined}
      value={value}
      onValueChange={(next) => onChange?.(next ?? '')}
    >
      {SCREENS.map((screen) => (
        <TabBarItem key={screen.value} value={screen.value}>
          <TabBarIcon>
            <Icon>
              <Glyph name={screen.glyph} />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>{screen.label}</TabBarLabel>
        </TabBarItem>
      ))}
    </TabBar>
  );
}
