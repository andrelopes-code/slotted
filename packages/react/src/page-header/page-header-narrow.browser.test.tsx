import { cleanup, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Avatar } from '../avatar';
import { Button, IconButton } from '../button';
import { Glyph, Icon } from '../icon';
import { MenuItem } from '../menu';
import { Tag } from '../tag';
import { Toolbar, ToolbarItem, ToolbarOverflow } from '../toolbar';
import { PageHeader } from './page-header';
import { PageHeaderNotice } from './page-header-notice';
import {
  PageHeaderActions,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderVisual,
} from './page-header-parts';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * In a narrow container the title row wrapped its slots wherever the free
 * width ran out: the actions on a line of their own, the marks under the
 * heading, a long subheading over two or three lines, and a header whose
 * height jumped between widths with the same content.
 */
describe('a page header in a narrow container', () => {
  it('keeps the visual, the title and the actions on one row, each line once', async () => {
    const { header } = await open(360);
    const actions = box(header, 'actions');
    const title = box(header, 'title');

    expect(Math.abs(actions.top - title.top)).toBeLessThanOrEqual(1);
    expect(actions.right).toBeLessThanOrEqual(header.getBoundingClientRect().right + 0.5);
    for (const part of ['heading', 'subheading']) {
      const element = header.querySelector<HTMLElement>(`[data-part="${part}"]`)!;
      expect(element.getBoundingClientRect().height).toBeLessThanOrEqual(lineHeight(element) + 1);
    }

    expect(header.querySelector<HTMLElement>('[data-part="marks"]')!.offsetHeight).toBe(0);
  });

  it('is as tall at every phone width', async () => {
    const heights: number[] = [];
    for (const width of [320, 360, 390, 430]) {
      heights.push((await open(width)).header.getBoundingClientRect().height);
    }

    expect(new Set(heights).size).toBe(1);
  });
});

describe('a page header with extreme content at 320 pixels', () => {
  it('keeps one line each, draws no marks and no action on a line of its own', async () => {
    cleanup();
    render(
      <div style={{ inlineSize: 320 }}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderVisual>
                <Avatar name="Northwind Freight" size="md" />
              </PageHeaderVisual>
              <PageHeaderTitle>
                <PageHeaderHeading>
                  Carrier invoice INV-2026-118734 for the Pacific Northwest region
                </PageHeaderHeading>
                <PageHeaderMarks>
                  <Tag size="sm">Freight</Tag>
                  <Tag size="sm">Q4</Tag>
                  <Tag size="sm" tone="warning">
                    Under review
                  </Tag>
                </PageHeaderMarks>
                <PageHeaderSubheading>
                  Northwind Freight LLC · Net 45 · Tacoma, Portland and Boise fleets
                </PageHeaderSubheading>
              </PageHeaderTitle>
              <PageHeaderActions>
                <IconButton aria-label="Invoice actions">
                  <Icon>
                    <Glyph name="ellipsis" />
                  </Icon>
                </IconButton>
              </PageHeaderActions>
            </PageHeaderTitleRow>
            <PageHeaderNotice value="$12,480.00">Difference to resolve</PageHeaderNotice>
          </PageHeaderTitleArea>
        </PageHeader>
      </div>,
    );
    for (let index = 0; index < 3; index += 1) await frame();
    const header = document.querySelector<HTMLElement>('[data-ui="page-header"]')!;

    expect(Math.abs(box(header, 'actions').top - box(header, 'title').top)).toBeLessThanOrEqual(1);
    for (const part of ['heading', 'subheading']) {
      const element = header.querySelector<HTMLElement>(`[data-part="${part}"]`)!;
      expect(element.getBoundingClientRect().height).toBeLessThanOrEqual(lineHeight(element) + 1);
    }

    expect(header.querySelector<HTMLElement>('[data-part="marks"]')!.offsetHeight).toBe(0);
    expect(box(header, 'notice').height).toBeCloseTo(44, 0);
  });
});

async function open(width: number) {
  cleanup();
  render(
    <div style={{ inlineSize: width }}>
      <PageHeader size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderVisual>
              <Avatar name="Aurora Logistics" size="lg" />
            </PageHeaderVisual>
            <PageHeaderTitle>
              <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
              <PageHeaderMarks>
                <Tag size="sm">Replenishment</Tag>
                <Tag size="sm" tone="warning">
                  Under review
                </Tag>
              </PageHeaderMarks>
              <PageHeaderSubheading>
                Aurora Logistics LLC · Net 45 · Tacoma fleet
              </PageHeaderSubheading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <Button>Approve</Button>
              <IconButton aria-label="More actions">
                <Icon>
                  <Glyph name="ellipsis" />
                </Icon>
              </IconButton>
            </PageHeaderActions>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
    </div>,
  );
  for (let index = 0; index < 3; index += 1) await frame();

  return { header: document.querySelector<HTMLElement>('[data-ui="page-header"]')! };
}

function box(header: HTMLElement, part: string) {
  return header.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect();
}

function lineHeight(element: HTMLElement) {
  const style = getComputedStyle(element);

  return (
    parseFloat(style.lineHeight) + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
  );
}

/**
 * Beside a plain title a toolbar that folds into its menu takes what the title
 * leaves on the row, as at every width, and shows the actions that fit.
 */
describe('a toolbar of actions beside a plain title on a narrow header', () => {
  it('stays on the row, takes the room the title leaves and shows what fits', async () => {
    cleanup();
    render(
      <div style={{ inlineSize: 390 }}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Orders</PageHeaderHeading>
              </PageHeaderTitle>
              <PageHeaderActions>
                <Toolbar aria-label="Order actions" overflow="menu">
                  {['Approve', 'Reject', 'Export', 'Archive'].map((label) => (
                    <ToolbarItem counterpart={<MenuItem>{label}</MenuItem>} key={label}>
                      <Button size="sm">{label}</Button>
                    </ToolbarItem>
                  ))}
                  <ToolbarOverflow />
                </Toolbar>
              </PageHeaderActions>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
      </div>,
    );
    for (let index = 0; index < 6; index += 1) await frame();
    const header = document.querySelector<HTMLElement>('[data-ui="page-header"]')!;
    const visible = [...header.querySelectorAll('[data-ui="toolbar"] [data-part="item"]')].filter(
      (item) => !item.hasAttribute('hidden'),
    );

    expect(Math.abs(box(header, 'actions').top - box(header, 'title').top)).toBeLessThanOrEqual(1);
    expect(visible.length).toBeGreaterThanOrEqual(2);
  });
});

/**
 * What waits on a record went in the marks, as a tag: a descriptive weight, no
 * target, and the first part a narrow header lets go. A notice is the target
 * under the title row, drawn only while something waits.
 */
describe('a notice under the title row', () => {
  it.each([360, 1024])(
    'is a button across the title area, 44 pixels tall, at %i',
    async (width) => {
      cleanup();
      render(
        <div style={{ inlineSize: width }}>
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>Reconciliation of account 4021-7</PageHeaderHeading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
              <PageHeaderNotice tone="warning" value="1,234.56">
                Difference to resolve
              </PageHeaderNotice>
            </PageHeaderTitleArea>
          </PageHeader>
        </div>,
      );
      for (let index = 0; index < 3; index += 1) await frame();
      const notice = screen.getByRole('button', { name: 'Difference to resolve 1,234.56' });
      const area = document.querySelector<HTMLElement>('[data-part="title-area"]')!;
      const row = box(area, 'title-row');
      const own = notice.getBoundingClientRect();

      expect(own.height).toBeCloseTo(44, 0);
      expect(own.left).toBeCloseTo(row.left, 0);
      expect(own.right).toBeCloseTo(row.right, 0);
      expect(own.top).toBeGreaterThan(row.bottom);
      expect(
        notice.querySelector('[data-part="notice-value"]')!.getBoundingClientRect().right,
      ).toBeLessThan(own.right);
    },
  );

  it('cuts a long label before the value, which stays whole, at 320 pixels', async () => {
    cleanup();
    render(
      <div style={{ inlineSize: 320 }}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Reconciliation of account 4021-7 at HQ</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
            <PageHeaderNotice tone="secondary" value="03/12/2026">
              Closed on the last business day of the month · Reopen
            </PageHeaderNotice>
          </PageHeaderTitleArea>
        </PageHeader>
      </div>,
    );
    for (let index = 0; index < 3; index += 1) await frame();
    const notice = document.querySelector<HTMLElement>('[data-part="notice"]')!;
    const label = notice.querySelector<HTMLElement>('[data-part="notice-label"]')!;
    const value = notice.querySelector<HTMLElement>('[data-part="notice-value"]')!;

    expect(notice.getAttribute('data-tone')).toBe('secondary');
    expect(notice.getBoundingClientRect().height).toBeCloseTo(44, 0);
    expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    expect(value.scrollWidth).toBeLessThanOrEqual(value.clientWidth);
    expect(value.getBoundingClientRect().right).toBeLessThan(notice.getBoundingClientRect().right);
  });
});
