import { PT_BR } from '@slotted/core/i18n/pt-BR';
import type { SessionEndReason } from '@slotted/core/session-timeout';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { Button } from '../button';
import { DialogBody, DialogFooter, DialogHeader } from '../dialog';
import { SlottedProvider } from '../i18n';
import { TimerRing } from '../timer';
import { SessionTimeout } from './session-timeout';
import { SessionTimeoutDescription } from './session-timeout-description';
import { SessionTimeoutError } from './session-timeout-error';
import { SessionTimeoutSignOut } from './session-timeout-sign-out';
import { SessionTimeoutStay } from './session-timeout-stay';
import { SessionTimeoutTimer } from './session-timeout-timer';
import { SessionTimeoutTitle } from './session-timeout-title';
import { REACT_SESSION_TIMEOUT_DOCS, REACT_SESSION_TIMEOUT_TOKENS } from './session-timeout.docs';
import type { SessionTimeoutProps } from './session-timeout.types';

const SECOND = 1_000;
const ENDED: Record<SessionEndReason, string> = {
  timeout: 'Signed out after inactivity.',
  signOut: 'Signed out.',
  elsewhere: 'Signed out in another tab.',
};

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_SESSION_TIMEOUT_DOCS.sessionTimeout.scenes, {
    playground: Playground,
    idle: Idle,
    deadline: Deadline,
    renew: Renew,
    tabs: Tabs,
    locale: Locale,
    custom: Custom,
    accessibility: Accessibility,
  }) as never;

const meta = {
  title: 'Components/Session timeout',
  component: SessionTimeout,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Session timeout',
        description: 'Warns before a session ends for inactivity, with a dial of the time left.',
        framework: 'React',
        ...REACT_SESSION_TIMEOUT_DOCS.sessionTimeout,
        tokens: REACT_SESSION_TIMEOUT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof SessionTimeout>;

export default meta;
type Story = StoryObj<typeof meta>;

interface SceneProps extends Partial<SessionTimeoutProps> {
  label: string;
  note: string;
  /** Called on sign-in, before the session starts. */
  onSignIn?: () => void;
}

/**
 * One demonstration, opened from Sign in: an alert dialog is modal, so a
 * scene that stood open would take the whole page over.
 */
function Scene({ label, note, onSignIn, ...props }: SceneProps) {
  const [signedIn, setSignedIn] = useState(false);
  const [status, setStatus] = useState('Not signed in.');

  function handleSignIn() {
    onSignIn?.();
    setStatus('Signed in · leave the page alone for 10 seconds.');
    setSignedIn(true);
  }

  function handleExpire(reason: SessionEndReason) {
    setStatus(ENDED[reason]);
    setSignedIn(false);
  }

  return (
    <section className="slotted-demo-scene">
      <header className="slotted-demo-scene__header">
        <span className="slotted-demo-scene__label">{label}</span>
        <span className="slotted-demo-scene__note">{note}</span>
      </header>
      <div className="slotted-demo-stage" data-align="start" data-layout="stack">
        <p role="status">{status}</p>
        {signedIn && (
          <SessionTimeout
            channel={null}
            idleTimeout={10 * SECOND}
            warningDuration={20 * SECOND}
            onExpire={handleExpire}
            {...props}
          />
        )}
        {!signedIn && (
          <Button size="sm" variant="outline" onClick={handleSignIn}>
            Sign in
          </Button>
        )}
      </div>
    </section>
  );
}

export const Playground: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('playground'),
  render: () => <Scene label="Ten seconds idle" note="The warning lasts 20 seconds." />,
};

export const Idle: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('idle'),
  render: () => (
    <Scene label="Activity starts again" note="Move the pointer before the warning to restart." />
  ),
};

export const Deadline: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('deadline'),
  render: () => <DeadlineScene />,
};

export const Renew: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('renew'),
  render: () => <RenewScene />,
};

export const Tabs: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('tabs'),
  render: () => (
    <Scene
      channel="slotted-storybook-session"
      label="Two tabs"
      note="Open this story in a second tab and sign in."
    />
  ),
};

export const Locale: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('locale'),
  render: () => (
    <SlottedProvider catalogs={{ 'pt-BR': PT_BR }} locale="pt-BR">
      <Scene label="Portuguese" note="Every word from the pt-BR catalog." />
    </SlottedProvider>
  ),
};

export const Custom: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('custom'),
  render: () => (
    <Scene label="An own look" note="A header, the ring in a row, its own words.">
      <CustomWarning />
    </Scene>
  ),
};

export const Accessibility: Story = {
  args: { channel: null, idleTimeout: 10 * SECOND },
  parameters: scenario('accessibility'),
  render: () => (
    <Scene
      label="A minute to answer"
      note="Focus on Stay signed in; the time left is said every 30 seconds."
      warningDuration={60 * SECOND}
    />
  ),
};

/* The token ends 40 seconds after signing in; the renewal returns the next deadline. */
function DeadlineScene() {
  const [expiresAt, setExpiresAt] = useState(0);

  function handleExtend() {
    const next = Date.now() + 40 * SECOND;

    setExpiresAt(next);

    return next;
  }

  return (
    <Scene
      expiresAt={expiresAt}
      idleTimeout={15 * 60 * SECOND}
      label="A 40-second token"
      note="The warning opens at 20 seconds, whatever the activity."
      onExtend={handleExtend}
      onSignIn={() => setExpiresAt(Date.now() + 40 * SECOND)}
    />
  );
}

/* Every other renewal fails after a second, as a lost connection would. */
function RenewScene() {
  const [attempts, setAttempts] = useState(0);

  function handleExtend() {
    const attempt = attempts + 1;

    setAttempts(attempt);

    return new Promise<void>((resolve, reject) => {
      setTimeout(
        () => (attempt % 2 === 1 ? reject(new Error('Network error')) : resolve()),
        SECOND,
      );
    });
  }

  return (
    <Scene
      label="The first renewal fails"
      note="Stay loads, then the error line speaks."
      onExtend={handleExtend}
    />
  );
}

function CustomWarning(): ReactNode {
  return (
    <>
      <DialogHeader>
        <SessionTimeoutTitle>Still working on the March close?</SessionTimeoutTitle>
        <SessionTimeoutDescription>
          Your ledger stays locked while you are away.
        </SessionTimeoutDescription>
      </DialogHeader>

      <DialogBody>
        <SessionTimeoutTimer>
          <TimerRing />
        </SessionTimeoutTimer>
        <SessionTimeoutError />
      </DialogBody>

      <DialogFooter>
        <SessionTimeoutSignOut variant="ghost">Sign out now</SessionTimeoutSignOut>
        <SessionTimeoutStay>Keep working</SessionTimeoutStay>
      </DialogFooter>
    </>
  );
}
