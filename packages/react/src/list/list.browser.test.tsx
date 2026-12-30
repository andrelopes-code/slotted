import { render } from '@testing-library/react';
import type { CSSProperties, ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

import { Glyph, Icon } from '../icon';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemButton,
  ListItemEnd,
  ListItemLabel,
  ListItemSelect,
  ListItemStart,
} from '../list-item';
import { List, ListSection } from './index';
import type { ListProps, ListVariant } from './index';

function stickyLabel(variant: ListVariant, style?: CSSProperties) {
  const { container } = render(
    <div style={style}>
      <List variant={variant}>
        <ListSection end="12" label="Today" sticky>
          <ListItem>
            <ListItemBody>
              <ListItemLabel>Row</ListItemLabel>
            </ListItemBody>
          </ListItem>
        </ListSection>
      </List>
    </div>,
  );

  return {
    label: getComputedStyle(container.querySelector('[data-part="section-label"]')!),
    list: getComputedStyle(container.querySelector('[data-ui="list"]')!),
  };
}

describe('a sticky group heading', () => {
  it('paints the ground the consumer names for a plain list', () => {
    const { label } = stickyLabel('plain', {
      '--slotted-list-section-background': 'rgb(1, 2, 3)',
    } as CSSProperties);

    expect(label.backgroundColor).toBe('rgb(1, 2, 3)');
  });

  it('paints the list background of a framed list without the token', () => {
    const { label, list } = stickyLabel('framed', {
      '--slotted-list-background': 'rgb(4, 5, 6)',
    } as CSSProperties);

    expect(list.backgroundColor).toBe('rgb(4, 5, 6)');
    expect(label.backgroundColor).toBe('rgb(4, 5, 6)');
  });
});

/* The tile sat inside the list's content box: either the icon touched the tile's edge or the content
   left the page margin. The tile reaches past the content, which keeps the container's inline edge. */
describe('a list with the inset fill in a page container', () => {
  const REACH = 10;

  function mount(props: ListProps = {}) {
    const { container } = render(
      <div
        data-testid="page"
        style={
          {
            '--slotted-list-fill-inset': `${REACH}px`,
            '--slotted-list-item-border-color': 'rgb(1, 2, 3)',
            boxSizing: 'border-box',
            inlineSize: 390,
            paddingInline: 16,
          } as CSSProperties
        }
      >
        <p>Page text</p>
        <List fill="inset" {...props}>
          <ListSection label="Today">
            <ListItem>
              <ListItemButton>
                <ListItemStart>
                  <Icon>
                    <Glyph name="circle-info" />
                  </Icon>
                </ListItemStart>
                <ListItemBody>
                  <ListItemLabel>First</ListItemLabel>
                </ListItemBody>
                <ListItemEnd>12.00</ListItemEnd>
              </ListItemButton>
            </ListItem>
            <ListItem>
              <ListItemButton>
                <ListItemBody>
                  <ListItemLabel>Second</ListItemLabel>
                </ListItemBody>
              </ListItemButton>
            </ListItem>
            <ListItem selected>
              <ListItemButton>
                <ListItemBody>
                  <ListItemLabel>Third</ListItemLabel>
                </ListItemBody>
              </ListItemButton>
            </ListItem>
          </ListSection>
        </List>
      </div>,
    );
    const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();

    return {
      box,
      page: container.querySelector<HTMLElement>('[data-testid="page"]')!,
      rows: [...container.querySelectorAll<HTMLElement>('[data-ui="list-item"]')],
      text: box('p'),
    };
  }

  it('keeps the leading icon, the label and the end on the inline edges of the page text', () => {
    const { box, text } = mount();

    expect(box('[data-part="start"] [data-ui="icon"]').left).toBeCloseTo(text.left, 1);
    expect(box('[data-part="end"]').right).toBeCloseTo(text.right, 1);
    const name = document.createRange();
    name.selectNodeContents(document.querySelector('[data-part="section-label"]')!);
    expect(name.getBoundingClientRect().left).toBeCloseTo(text.left, 1);
  });

  /* The content got the reach back and the parts beside it did not: a switch at the end of a row
     stood past the rule and the page text. */
  it('keeps the controls beside the content on the same edges', () => {
    const { container } = render(
      <div style={{ inlineSize: 390, paddingInline: 16 }}>
        <p>Page text</p>
        <List fill="inset" inset>
          <ListItem>
            <ListItemSelect>
              <button type="button">Choose</button>
            </ListItemSelect>
            <ListItemButton>
              <ListItemBody>
                <ListItemLabel>First</ListItemLabel>
              </ListItemBody>
            </ListItemButton>
            <ListItemActions>
              <button type="button">Add</button>
            </ListItemActions>
          </ListItem>
        </List>
      </div>,
    );
    const box = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();

    expect(box('[data-part="actions"] button').right).toBeCloseTo(box('p').right, 1);
    expect(box('[data-part="select"] button').left).toBeCloseTo(box('p').left, 1);
  });

  it('starts the pressed tile the token before the text, with the row radius, and presses there', async () => {
    const { rows, text } = mount();
    const row = rows[0]!;
    const tile = row.getBoundingClientRect();

    expect(tile.left).toBeCloseTo(text.left - REACH, 1);
    expect(tile.right).toBeCloseTo(text.right + REACH, 1);
    expect(parseFloat(getComputedStyle(row).borderTopLeftRadius)).toBeGreaterThan(0);
    expect(
      document.elementFromPoint(tile.left + 2, tile.top + tile.height / 2)?.closest('button'),
    ).not.toBeNull();
    expect(getComputedStyle(rows[2]!).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  });

  it('widens no page that pads its content by as much', () => {
    const { page } = mount();

    expect(page.scrollWidth).toBe(page.clientWidth);
  });

  it('draws the rule between rows from edge to edge of the content', () => {
    const { rows } = mount({ variant: 'ruled' });
    const rule = getComputedStyle(rows[1]!, '::after');

    expect(rule.left).toBe(`${REACH}px`);
    expect(rule.right).toBe(`${REACH}px`);
    expect(rule.boxShadow).toContain('rgb(1, 2, 3)');
    expect(getComputedStyle(rows[1]!).boxShadow).not.toContain('rgb(1, 2, 3)');
  });

  it('leaves a framed list to its frame', () => {
    const { box, text } = mount({ variant: 'framed' });

    expect(box('[data-ui="list"]').left).toBeCloseTo(text.left, 1);
  });
});

/** The frame cut the ring of a selected row at the corners: the row was square, and the frame is not. */
describe('the corners of a framed list', () => {
  const FRAME = {
    '--slotted-list-border-width': '2px',
    '--slotted-list-radius': '12px',
  } as CSSProperties;

  /** Start-start, start-end, end-end and end-start of every row. */
  const corners = (list: ReactElement) =>
    [...render(list).container.querySelectorAll('[data-ui="list-item"]')].map((row) => {
      const style = getComputedStyle(row);

      return [
        style.borderStartStartRadius,
        style.borderStartEndRadius,
        style.borderEndEndRadius,
        style.borderEndStartRadius,
      ].join(' ');
    });

  it('gives the first and the last row the inner corners of the frame', () => {
    const rows = corners(
      <List style={FRAME} variant="framed">
        <ListItem current selected>
          First
        </ListItem>
        <ListItem>Second</ListItem>
        <ListItem selected>Third</ListItem>
      </List>,
    );

    expect(rows).toEqual(['10px 10px 0px 0px', '0px 0px 0px 0px', '0px 0px 10px 10px']);
  });

  it('rounds the four corners of a row that is alone', () => {
    const rows = corners(
      <List style={FRAME} variant="framed">
        <ListItem selected>Only</ListItem>
      </List>,
    );

    expect(rows).toEqual(['10px 10px 10px 10px']);
  });

  it('rounds only the end of the last group: each one starts with its heading', () => {
    const rows = corners(
      <List style={FRAME} variant="framed">
        <ListSection label="Today">
          <ListItem selected>One</ListItem>
        </ListSection>
        <ListSection label="Yesterday">
          <ListItem selected>Two</ListItem>
        </ListSection>
      </List>,
    );

    expect(rows).toEqual(['0px 0px 0px 0px', '0px 0px 10px 10px']);
  });

  it('leaves the rows of a ruled list square', () => {
    const rows = corners(
      <List style={FRAME} variant="ruled">
        <ListItem selected>Only</ListItem>
      </List>,
    );

    expect(rows).toEqual(['0px 0px 0px 0px']);
  });
});
