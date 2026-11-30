import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Alert, AlertContent, AlertDescription } from '../alert';
import { AspectRatio } from '../aspect-ratio';
import { Message, MessageBody } from '../message';
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from './index';

/**
 * The scroller lays out its own `content` part. An alert in a message has a
 * part of the same name, and a descendant rule gave it the scroller's inset,
 * its full height and its bottom alignment.
 */
describe('an alert nested in a message of the scroller', () => {
  it('keeps its own content layout', () => {
    render(
      <div style={{ blockSize: 400, inlineSize: 338 }}>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              <Message>
                <MessageBody>
                  <Alert reach="inline" tone="warning">
                    <AlertContent>
                      <AlertDescription>
                        A sentence long enough to wrap onto a second line inside a narrow column.
                      </AlertDescription>
                    </AlertContent>
                  </Alert>
                </MessageBody>
              </Message>
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </div>,
    );
    const content = document.querySelector(
      '[data-ui="alert"] [data-part="content"]',
    ) as HTMLElement;

    const style = getComputedStyle(content);

    expect(style.padding).toBe('0px');
    expect(style.minBlockSize).not.toBe('100%');
    expect(style.justifyContent).not.toBe('flex-end');
  });
});

/**
 * The frame fills a bounded parent and never takes its height from its rows.
 * An aspect-ratio frame in a flex column grows around taller content, so a
 * scroller that contributed its rows' height stood as tall as all of them.
 * Then the room the engine keeps under an arriving question, measured against
 * that height, grew the frame, which grew the room again: 9084 px after
 * twenty frames, and without end.
 */
describe('a scroller in an aspect-ratio frame of a flex column', () => {
  it('holds the frame at its ratio when an anchored question arrives', async () => {
    const view = render(<AnchoredThread sent={false} />);

    await frames(10);
    view.rerender(<AnchoredThread sent />);
    await frames(20);
    const first = rootBlockSize();
    await frames(20);
    const second = rootBlockSize();

    expect(first).toBeCloseTo(320, 0);
    expect(second).toBeCloseTo(first, 0);
  });
});

interface AnchoredThreadProps {
  sent: boolean;
}

function AnchoredThread({ sent }: AnchoredThreadProps) {
  const rows = Array.from({ length: sent ? 9 : 8 }, (_, index) => index);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', inlineSize: 320 }}>
      <AspectRatio ratio="square">
        <MessageScroller peek={48} scrollMargin={8}>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {rows.map((index) => (
                <MessageScrollerItem key={index} messageId={`m${index}`} anchor={index % 2 === 0}>
                  A row of the conversation, long enough to wrap onto a second line.
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
        </MessageScroller>
      </AspectRatio>
    </div>
  );
}

function rootBlockSize(): number {
  const root = document.querySelector('[data-ui="message-scroller"]') as HTMLElement;
  return root.getBoundingClientRect().height;
}

async function frames(count: number): Promise<void> {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
