import { keyedProps, withSelectorKey } from '@slotted/core/selector-key';
import { Children, isValidElement, useContext, useEffect } from 'react';
import type { KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';

import { Glyph, Icon } from '../icon';
import { reasonOf, useMessage } from './message';
import { MessageActivityMark } from './message-activity-mark';
import { BubbleMetaContext } from './bubble-context';
import type {
  MessageActivityProps,
  MessageActivityStepProps,
  MessagePartProps,
  MessageReceiptProps,
  MessageRootProps,
  MessageSpanProps,
  MessageTimeProps,
  MessageVersionsProps,
} from './message.types';

type Part = { render?: ((props: MessageRootProps) => ReactElement) | undefined };

function part<P extends Part>(name: string, element: 'div' | 'span') {
  return function MessagePart({ render, ...nativeProps }: P) {
    const rootProps = withSelectorKey(nativeProps as MessageRootProps, 'part', name);
    if (render !== undefined) return render(rootProps);
    return element === 'div' ? <div {...rootProps} /> : <span {...rootProps} />;
  };
}

/** The box the sender's avatar stands in: at the foot of a run, or beside the name in a thread. */
export const MessageAvatar = part<MessagePartProps>('avatar', 'div');

/** The column of the words: the header, the bubbles, the attachments and the footer. */
export const MessageBody = part<MessagePartProps>('body', 'div');

/** The name and, in a thread, the hour, over the words. */
export const MessageHeader = part<MessagePartProps>('header', 'div');

/** What is said about the message under it: a receipt outside a bubble, the actions, the versions. */
export const MessageFooter = part<MessagePartProps>('footer', 'div');

/**
 * The sender's name. While it is on the page the article is named by it, so a
 * screen reader that moves from article to article hears who spoke.
 */
export function MessageAuthor({ id, render, ...nativeProps }: MessageSpanProps) {
  const message = useMessage();
  const { authorId, registerAuthor } = message;
  const ownId = id ?? authorId;

  useEffect(() => {
    registerAuthor(ownId);
    return () => registerAuthor(null);
  }, [ownId, registerAuthor]);

  const rootProps: MessageRootProps = keyedProps({
    ...nativeProps,
    'data-part': 'author',
    id: ownId,
  });
  return render === undefined ? <span {...rootProps} /> : render(rootProps);
}

/** The hour, as a `time` element; `dateTime` is the machine-readable instant. */
export function MessageTime({ render, ...nativeProps }: MessageTimeProps) {
  const rootProps = keyedProps({ ...nativeProps, 'data-part': 'time' }) as MessageRootProps;
  return render === undefined ? <time {...(rootProps as MessageTimeProps)} /> : render(rootProps);
}

const RECEIPT_GLYPH = {
  sending: 'clock',
  sent: 'check',
  delivered: 'check-check',
  read: 'check-check',
} as const;

/**
 * Where the message is in its delivery. Inside a bubble's meta it is a mark
 * beside the hour with the word hidden for assistive technology; anywhere
 * else it is the word alone, set in the meta type — a mark beside a word of
 * twelve pixels is two voices saying one thing.
 */
export function MessageReceipt({ children, render, status, ...nativeProps }: MessageReceiptProps) {
  const message = useMessage();
  const inMeta = useContext(BubbleMetaContext);
  const resolved =
    status ?? (message.status === 'streaming' ? undefined : message.status) ?? 'sent';
  const word = message.t(resolved);
  const glyph = resolved === 'failed' ? undefined : RECEIPT_GLYPH[resolved];

  const rootProps: MessageRootProps = keyedProps({
    ...nativeProps,
    children:
      children ??
      (inMeta && glyph !== undefined ? (
        <>
          <Icon>
            <Glyph name={glyph} />
          </Icon>
          <span>{word}</span>
        </>
      ) : (
        word
      )),
    'data-part': 'receipt',
    'data-status': resolved,
  });
  return render === undefined ? <span {...rootProps} /> : render(rootProps);
}

/** The message's own actions — copy, reply, rate — as a toolbar the row reveals. */
export function MessageActions({ render, ...nativeProps }: MessagePartProps) {
  const { t } = useMessage();
  const rootProps: MessageRootProps = keyedProps({
    'aria-label': t('actions'),
    role: 'toolbar',
    ...nativeProps,
    'data-part': 'actions',
  });
  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}

/**
 * What a reply is doing before it has words, as a short log of steps. It is a
 * status region: a step that becomes current is read once, in words. `plain`
 * draws the steps with no frame, for a turn that stands on a rail.
 */
export function MessageActivity({
  render,
  shimmer = true,
  variant = 'bubble',
  ...nativeProps
}: MessageActivityProps) {
  const rootProps: MessageRootProps = keyedProps({
    role: 'status',
    ...nativeProps,
    'data-part': 'activity',
    ...(shimmer ? { 'data-shimmer': '' } : {}),
    'data-variant': variant,
  });
  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}

/** One step of an activity: done, in progress, or waiting. */
export function MessageActivityStep({
  children,
  icon,
  render,
  status = 'current',
  ...nativeProps
}: MessageActivityStepProps) {
  const rootProps: MessageRootProps = keyedProps({
    ...(status === 'current' ? { 'aria-current': 'step' as const } : {}),
    ...nativeProps,
    children: (
      <>
        <MessageActivityMark icon={icon} status={status} />
        <span>{children}</span>
      </>
    ),
    ...(status === 'complete' ? { 'data-complete': '' } : {}),
    ...(status === 'current' ? { 'data-current': '' } : {}),
    'data-part': 'activity-step',
  });
  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}

/**
 * `2 de 3` between two controls that page through a reply's versions. It
 * draws only while there are two or more; the controls stop at the ends
 * rather than wrapping, so the first and the last are where the reader left
 * them. `ArrowLeft` and `ArrowRight` on either control page as well.
 */
export function MessageVersions({
  children,
  onKeyDown,
  render,
  ...nativeProps
}: MessageVersionsProps) {
  const message = useMessage();
  const { requestVersion, t, version, versionCount } = message;
  if (versionCount < 2) return null;

  const step = (delta: number) => (event: MouseEvent<HTMLButtonElement>) =>
    requestVersion(version + delta, reasonOf(event), event);

  const rootProps: MessageRootProps = keyedProps({
    'aria-label': t('versions'),
    role: 'group',
    ...nativeProps,
    children: children ?? (
      <>
        <button
          aria-label={t('previousVersion')}
          data-part="version-previous"
          data-part-version-previous=""
          disabled={version <= 0}
          onClick={step(-1)}
          type="button"
        >
          <Icon>
            <Glyph name="chevron-right" />
          </Icon>
        </button>
        <span aria-live="polite" data-part="version-label" data-part-version-label="">
          {t('versionLabel', { current: version + 1, total: versionCount })}
        </span>
        <button
          aria-label={t('nextVersion')}
          data-part="version-next"
          data-part-version-next=""
          disabled={version >= versionCount - 1}
          onClick={step(1)}
          type="button"
        >
          <Icon>
            <Glyph name="chevron-right" />
          </Icon>
        </button>
      </>
    ),
    'data-part': 'versions',
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event as KeyboardEvent<HTMLDivElement>);
      if (event.defaultPrevented) return;
      const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
      const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl ? 'ArrowRight' : 'ArrowLeft';
      if (event.key !== forward && event.key !== back) return;
      event.preventDefault();
      requestVersion(version + (event.key === forward ? 1 : -1), 'keyboard', event);
    },
  });
  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}

/**
 * Whether a `MessageAuthor` is written inside a message, read from its
 * children: the first render, the server's included, names the article
 * before the author registers.
 */
export function writtenAuthor(children: ReactNode): boolean | string {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode; id?: string }>(child)) continue;

    const found =
      child.type === MessageAuthor ? (child.props.id ?? true) : writtenAuthor(child.props.children);
    if (found !== false) return found;
  }

  return false;
}
