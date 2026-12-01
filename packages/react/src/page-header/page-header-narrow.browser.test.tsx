import { cleanup, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Avatar } from '../avatar';
import { Button, IconButton } from '../button';
import { Glyph, Icon } from '../icon';
import { MenuItem } from '../menu';
import { Tag } from '../tag';
import { Toolbar, ToolbarItem, ToolbarOverflow } from '../toolbar';
import { PageHeader } from './page-header';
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
