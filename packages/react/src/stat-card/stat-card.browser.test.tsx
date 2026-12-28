import { render, renderHook } from '@testing-library/react';
import type { CSSProperties, ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { Button } from '../button';
import { Link } from '../link';
import { StatCard } from './stat-card';
import { StatCardDelta } from './stat-card-delta';
import {
  StatCardAction,
  StatCardComparison,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardMessage,
  StatCardTrend,
  StatCardUnit,
} from './stat-card-parts';
import { StatCardValue } from './stat-card-value';
import { StatDelta } from './stat-delta';
import { StatCardGroup } from './stat-card-group';
import type { StatCardProps } from './stat-card.types';
import { useCountTransition } from './use-count-transition';

// The tone roles, stated on a wrapper so the expected colors do not depend on a theme.
const TONES = {
  '--slotted-tone-danger-text': 'rgb(200, 0, 0)',
  '--slotted-tone-danger-border': 'rgb(0, 0, 200)',
} as CSSProperties;

/**
 * A part a status has no use for stays in the DOM under `hidden`, and the
 * family's own display rule on it beats the user agent's `[hidden]`.
 */
describe('a part of a stat card that its status hides', () => {
  it.each(['empty', 'error'] as const)('is not drawn under %s', (status) => {
    const { container } = render(
      <StatCard status={status}>
        <StatCardFigure>
          <StatCardValue />
          <StatCardDelta value={0.12} />
          <StatCardComparison>Same days last month: 900</StatCardComparison>
        </StatCardFigure>
        <StatCardTrend>
          <div />
        </StatCardTrend>
        <StatCardMessage>No value yet</StatCardMessage>
      </StatCard>,
    );

    for (const part of ['delta', 'comparison', 'trend']) {
      const element = container.querySelector<HTMLElement>(`[data-part="${part}"]`)!;

      expect(element.hidden).toBe(true);
      expect(getComputedStyle(element).display, part).toBe('none');
    }
  });

  it.each([
    ['empty', 'none'],
    ['error', 'none'],
    ['ready', 'block'],
  ] as const)('gives the trend of a panel lead under %s display %s', (status, display) => {
    const { container } = render(
      <StatCardGroup form="panel" aria-label="Figures">
        <StatCard status={status}>
          <StatCardFigure>
            <StatCardValue />
          </StatCardFigure>
          <StatCardTrend>
            <div />
          </StatCardTrend>
        </StatCard>
      </StatCardGroup>,
    );
    const trend = container.querySelector<HTMLElement>('[data-part="trend"]')!;

    expect(trend.hidden).toBe(status !== 'ready');
    expect(getComputedStyle(trend).display).toBe(display);
  });

  it('hides the message of a ready value', () => {
    const { container } = render(
      <StatCard status="ready">
        <StatCardFigure>
          <StatCardValue>1,200</StatCardValue>
        </StatCardFigure>
        <StatCardMessage>No value yet</StatCardMessage>
      </StatCard>,
    );
    const message = container.querySelector<HTMLElement>('[data-part="message"]')!;

    expect(message.hidden).toBe(true);
    expect(getComputedStyle(message).display).toBe('none');
  });
});

describe('a stat card with attention', () => {
  it('paints the value and the edge in the attention tone, and keeps the delta its own', () => {
    const { container } = renderCard({ attention: 'danger' });
    const root = container.querySelector<HTMLElement>('[data-ui="stat-card"]')!;
    const value = container.querySelector<HTMLElement>('[data-part="value"]')!;
    const delta = container.querySelector<HTMLElement>('[data-part="delta"]')!;

    expect(root.getAttribute('data-attention')).toBe('danger');
    expect(delta.getAttribute('data-tone')).toBe('success');
    expect(getComputedStyle(value).color).toBe('rgb(200, 0, 0)');
    expect(getComputedStyle(root, '::before').borderTopColor).toBe('rgb(0, 0, 200)');
  });

  it('paints neither without attention', () => {
    const { container } = renderCard({});
    const root = container.querySelector<HTMLElement>('[data-ui="stat-card"]')!;
    const value = container.querySelector<HTMLElement>('[data-part="value"]')!;

    expect(root.getAttribute('data-attention')).toBeNull();
    expect(getComputedStyle(value).color).not.toBe('rgb(200, 0, 0)');
    expect(getComputedStyle(root, '::before').borderTopColor).not.toBe('rgb(0, 0, 200)');
  });

  it('applies to a ready value only', () => {
    const { container } = renderCard({ attention: 'danger', loading: true });
    const root = container.querySelector<HTMLElement>('[data-ui="stat-card"]')!;

    expect(root.getAttribute('data-attention')).toBeNull();
  });
});

function renderCard(props: Partial<StatCardProps>) {
  return render(
    <div style={TONES}>
      <StatCard delta={0.08} goodWhen="up" {...props}>
        <StatCardHeader>
          <StatCardLabel>Uptime</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue value={0.91} />
          <StatCardDelta />
        </StatCardFigure>
      </StatCard>
    </div>,
  );
}

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * The loading card keeps the boxes of the loaded card. The value's bar is one
 * cap tall, as every text placeholder is, and stands at the middle of the
 * value's line, where the figure's capitals stand, not at its top.
 */
describe('a loading stat card', () => {
  it.each(['sm', 'md', 'lg'] as const)(
    'centers the value placeholder in the line the value takes at size %s',
    (size) => {
      const loaded = boxes(size, false);
      const loading = boxes(size, true);
      const bar = loading.container
        .querySelector('[data-part="value"] [data-ui="skeleton"]')!
        .getBoundingClientRect();

      expect(loading.value.height).toBeCloseTo(loaded.value.height, 0);
      expect(loading.value.top - loading.label.bottom).toBeCloseTo(
        loaded.value.top - loaded.label.bottom,
        0,
      );
      expect(bar.top + bar.height / 2).toBeCloseTo(loading.value.top + loading.value.height / 2, 0);
      expect(bar.top - loading.label.bottom).toBeGreaterThan(
        loading.value.top - loading.label.bottom,
      );
    },
  );
});

function boxes(size: 'sm' | 'md' | 'lg', loading: boolean) {
  const { container } = render(
    <StatCard layout="stacked" loading={loading} size={size}>
      <StatCardHeader>
        <StatCardLabel>Balance</StatCardLabel>
      </StatCardHeader>
      <StatCardFigure>
        <StatCardValue value="1,234.56" />
      </StatCardFigure>
    </StatCard>,
  );

  return {
    container,
    label: container.querySelector('[data-part="label"]')!.getBoundingClientRect(),
    value: container.querySelector('[data-part="value"]')!.getBoundingClientRect(),
  };
}

/* A changed figure moves from the number it showed, and a reader hears the final one. */
describe('a stat card value with transition count', () => {
  const timed = {
    '--slotted-duration-long': '320ms',
    '--slotted-easing-standard': 'cubic-bezier(0.2, 0, 0, 1)',
  } as CSSProperties;

  function card(value: number, style: CSSProperties = timed) {
    return (
      <StatCard aria-label="Revenue" style={style}>
        <StatCardFigure>
          <StatCardValue transition="count" value={value} />
        </StatCardFigure>
      </StatCard>
    );
  }

  const valueNode = () => document.querySelector<HTMLElement>('[data-part="value"]')!;
  const shown = () => Number(valueNode().querySelector('[aria-hidden="true"]')?.textContent ?? NaN);

  it('draws a number between the two during the move, and the final text after it', async () => {
    const { rerender } = render(card(100));
    expect(valueNode().textContent).toBe('100');

    rerender(card(200));
    let between = false;
    for (let index = 0; index < 60 && valueNode().textContent !== '200'; index += 1) {
      await frame();
      const number = shown();
      if (number > 100 && number < 200) between = true;
    }

    expect(between).toBe(true);
    expect(valueNode().textContent).toBe('200');
  });

  it('says the final number throughout the move', async () => {
    const { rerender } = render(card(100));

    rerender(card(200));
    await frame();
    await frame();

    const said = valueNode().querySelector('[data-ui="visually-hidden"]');
    expect(said?.textContent).toBe('200');
    expect(valueNode().querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('moves in one step when the long duration is 1ms', async () => {
    const quick = { '--slotted-duration-long': '1ms' } as CSSProperties;
    const { rerender } = render(card(100, quick));

    rerender(card(200, quick));
    await frame();

    expect(valueNode().textContent).toBe('200');
  });
});

describe('useCountTransition', () => {
  it('returns the value on the first render, and reaches a new one after a change', async () => {
    const root = document.documentElement;
    root.style.setProperty('--slotted-duration-long', '320ms');
    const { result, rerender } = renderHook(({ value }) => useCountTransition(value), {
      initialProps: { value: 100 },
    });
    expect(result.current).toBe(100);

    rerender({ value: 200 });
    let between = false;
    for (let index = 0; index < 60 && result.current !== 200; index += 1) {
      await frame();
      if (result.current > 100 && result.current < 200) between = true;
    }

    expect(between).toBe(true);
    expect(result.current).toBe(200);
    root.style.removeProperty('--slotted-duration-long');
  });
});

describe('the header of a stat card with an action', () => {
  const header = (label: string, action: ReactNode) => (
    <StatCard layout="stacked" size="sm">
      <StatCardHeader>
        <StatCardLabel>{label}</StatCardLabel>
        {action}
      </StatCardHeader>
      <StatCardFigure>
        <StatCardValue value="7.88" />
      </StatCardFigure>
    </StatCard>
  );
  const button = (label: string) => (
    <StatCardAction>
      <Button size="sm" variant="outline">
        {label}
      </Button>
    </StatCardAction>
  );
  const part = (root: ParentNode, name: string) =>
    root.querySelector(`[data-part="${name}"]`)!.getBoundingClientRect();

  it('keeps a short label and its action on one line when both fit', () => {
    const { container } = render(
      <div style={{ inlineSize: 245 }}>{header('Estimate', button('Use this estimate'))}</div>,
    );
    const label = part(container, 'label');
    const action = part(container, 'action');

    expect(action.top).toBeLessThan(label.bottom);
    expect(action.left).toBeGreaterThanOrEqual(label.right);
  });

  it('breaks under a label longer than its floor, which then takes the line', () => {
    const { container } = render(
      <div style={{ inlineSize: 245 }}>
        {header('Estimated value of the open orders', button('Use this estimate'))}
      </div>,
    );
    const label = part(container, 'label');
    const action = container.querySelector('[data-part="action"] > button')!;

    expect(action.getBoundingClientRect().top).toBeGreaterThanOrEqual(label.bottom - 0.5);
    expect(label.width).toBeCloseTo(part(container, 'header').width, 0);
  });

  it('wraps a long label beside an action and gives it the room left', () => {
    const { container } = render(
      <div style={{ inlineSize: 400 }}>
        {header(
          'Estimated value of the open orders of the quarter before taxes and fees',
          button('Use'),
        )}
      </div>,
    );
    const label = part(container, 'label');
    const action = part(container, 'action');

    expect(action.top).toBeLessThan(label.bottom);
    expect(label.width).toBeGreaterThan(200);
    expect(label.height).toBeGreaterThan(20);
  });

  it('never lets a label pass the width of a narrow card', () => {
    const { container } = render(
      <div style={{ inlineSize: 160 }}>
        {header('Estimated value of the open orders', button('Use'))}
      </div>,
    );

    expect(part(container, 'label').right).toBeLessThanOrEqual(part(container, 'header').right);
  });

  it.each([
    ['a button', button('Use')],
    [
      'a link',
      <StatCardAction key="link">
        <Link href="#details">Details</Link>
      </StatCardAction>,
    ],
  ])('keeps the value on the line of its neighbours’ values beside %s', (_name, action) => {
    const { container } = render(
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', inlineSize: 800 }}>
        {header('Net', null)}
        {header('Estimate', action)}
      </div>,
    );
    const [plain, acting] = [...container.querySelectorAll('[data-part="value"]')].map((value) =>
      value.getBoundingClientRect(),
    );

    expect(Math.abs(plain!.top - acting!.top)).toBeLessThanOrEqual(1);
  });
});

/**
 * The delta on its own draws the card's delta and no card: no frame, no
 * inset, the body's size at a medium weight, and the glyph turned over for a
 * fall, as tall as the text.
 */
describe('a delta with no card around it', () => {
  it('draws the change in its tone at the body size, and no frame', () => {
    render(
      <p style={{ fontSize: '14px' }}>
        <StatDelta goodWhen="down" value={-0.073} />
      </p>,
    );
    const root = document.querySelector<HTMLElement>('[data-variant="delta"]')!;
    const delta = root.querySelector<HTMLElement>('[data-part="delta"]')!;
    const icon = delta.querySelector<HTMLElement>('[data-part="indicator"] > [data-ui="icon"]')!;
    const style = getComputedStyle(delta);

    expect(getComputedStyle(root, '::before').content).toBe('none');
    expect(getComputedStyle(root).paddingInlineStart).toBe('0px');
    expect(style.fontWeight).toBe('500');
    expect(style.fontSize).toBe('14px');
    expect(getComputedStyle(icon).rotate).toBe('x 180deg');
    expect(icon.getBoundingClientRect().height).toBeCloseTo(14, 0);
    expect(style.color).toBe(tokenColor('--slotted-tone-success-text'));
  });
});

/** A token's color as the browser resolves it, `''` when it is not set. */
function tokenColor(token: string) {
  const probe = document.createElement('span');
  probe.style.color = `var(${token})`;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();

  return color;
}

/**
 * Below 600 pixels a page's figures fell to one column of full tiles or two
 * columns of wrapped comparisons. In the compact size class a group of cards
 * is one panel of rows of one height, led by the figure that asks for
 * attention.
 */
describe('a group of figures in the compact size class', () => {
  it('is one panel of rows, led by the figure in danger at the lead size', async () => {
    await page.viewport(390, 844);
    render(
      <StatCardGroup>
        <Figure label="Open balance" value={38000} note="Of a total line of $38,000.00" />
        <Figure
          attention="danger"
          label="Overdue"
          value={4120}
          note="Three invoices past 30 days"
          delta={0.12}
        />
        <Figure label="Paid this month" value={12900} note="Eleven invoices" delta={-0.04} />
      </StatCardGroup>,
    );
    const group = document.querySelector<HTMLElement>('[data-variant="group"]')!;
    const rows = [...group.querySelectorAll<HTMLElement>(':scope > [data-ui="stat-card"]')];
    const ordered = [...rows].sort(
      (a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top,
    );
    const value = (row: HTMLElement) =>
      parseFloat(getComputedStyle(row.querySelector('[data-part="value"]')!).fontSize);

    expect(group).toHaveAttribute('data-form', 'panel');
    for (const row of rows) expect(getComputedStyle(row, '::before').content).toBe('none');
    expect(ordered[0]).toBe(rows[1]);
    expect(value(rows[1]!)).toBeGreaterThan(value(rows[0]!));
    expect(rows[0]!.getBoundingClientRect().height).toBeCloseTo(
      rows[2]!.getBoundingClientRect().height,
      0,
    );
    for (const row of [rows[0]!, rows[2]!]) {
      const note = row.querySelector<HTMLElement>('[data-part="comparison"]')!;
      expect(note.scrollWidth).toBeLessThanOrEqual(note.clientWidth);
    }
  });

  it('keeps the lead without a delta on its own lines: label, value, comparison', async () => {
    await page.viewport(390, 844);
    render(
      <StatCardGroup form="panel" aria-label="Figures">
        <StatCard>
          <StatCardHeader>
            <StatCardLabel>Balance</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={8091.61} />
            <StatCardComparison>Everything recorded until today</StatCardComparison>
          </StatCardFigure>
        </StatCard>
        <StatCard>
          <StatCardHeader>
            <StatCardLabel>In 30 days</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={12801.95} />
            <StatCardComparison>9 scheduled transactions</StatCardComparison>
          </StatCardFigure>
        </StatCard>
      </StatCardGroup>,
    );
    const [lead, row] = document.querySelectorAll<HTMLElement>(
      '[data-variant="group"] > [data-ui="stat-card"]',
    );
    const box = (card: HTMLElement, part: string) =>
      card.querySelector(`[data-part="${part}"]`)!.getBoundingClientRect();

    expect(box(lead!, 'label').bottom).toBeLessThanOrEqual(box(lead!, 'value').top);
    expect(box(lead!, 'value').bottom).toBeLessThanOrEqual(box(lead!, 'comparison').top);
    expect(box(lead!, 'label').width).toBeGreaterThan(0);
    /* A row without a delta keeps the row's own form: the label beside the value. */
    expect(box(row!, 'label').top).toBeCloseTo(box(row!, 'value').top, -1);
    expect(box(row!, 'label').right).toBeLessThanOrEqual(box(row!, 'value').left);
  });

  /* A row's unit is drawn at the delta's size, muted, unless a theme sets the row's tokens. */
  it('draws a row value whole when the row unit tokens name the value’s type', async () => {
    await page.viewport(390, 844);
    const whole = {
      '--slotted-stat-card-group-row-unit-font-size': 'var(--slotted-font-size-2xl, 1.25rem)',
      '--slotted-stat-card-group-row-unit-font-weight': '600',
      '--slotted-stat-card-group-row-unit-color': 'rgb(1, 2, 3)',
    } as CSSProperties;
    render(
      <div style={whole}>
        <StatCardGroup form="panel" aria-label="Figures">
          <StatCard size="sm">
            <StatCardHeader>
              <StatCardLabel>Balance</StatCardLabel>
            </StatCardHeader>
            <StatCardFigure>
              <StatCardValue>
                <StatCardUnit>$</StatCardUnit>8,091<StatCardUnit>.61</StatCardUnit>
              </StatCardValue>
            </StatCardFigure>
          </StatCard>
          <StatCard size="sm">
            <StatCardHeader>
              <StatCardLabel>Due</StatCardLabel>
            </StatCardHeader>
            <StatCardFigure>
              <StatCardValue>
                <StatCardUnit>$</StatCardUnit>2,099<StatCardUnit>.32</StatCardUnit>
              </StatCardValue>
              <StatCardComparison>Next due on 12/10</StatCardComparison>
            </StatCardFigure>
          </StatCard>
        </StatCardGroup>
      </div>,
    );
    const [lead, row] = document.querySelectorAll<HTMLElement>(
      '[data-variant="group"] > [data-ui="stat-card"]',
    );
    const style = (card: HTMLElement, part: string) =>
      [...card.querySelectorAll(`[data-part="${part}"]`)].map((node) => getComputedStyle(node));
    const [rowValue] = style(row!, 'value');
    const [leadValue] = style(lead!, 'value');

    for (const unit of style(row!, 'unit')) {
      expect(unit.fontSize).toBe(rowValue!.fontSize);
      expect(unit.fontWeight).toBe('600');
      expect(unit.color).toBe('rgb(1, 2, 3)');
    }
    /* The lead keeps its split form. */
    for (const unit of style(lead!, 'unit')) {
      expect(parseFloat(unit.fontSize)).toBeLessThan(parseFloat(leadValue!.fontSize));
      expect(unit.color).not.toBe('rgb(1, 2, 3)');
    }
  });

  /* The lead in attention stands on the tone's surface with a muted comparison. A product that
     states attention in ink alone turns the surface off and gives the comparison the tone. */
  describe('in attention', () => {
    const draw = async (tokens: Record<string, string>, attention: 'danger' | 'warning') => {
      await page.viewport(390, 844);
      render(
        <div
          style={
            {
              ...TONES,
              '--slotted-text-muted': 'rgb(90, 90, 90)',
              '--slotted-tone-danger-surface': 'rgb(255, 230, 230)',
              '--slotted-tone-warning-surface': 'rgb(255, 250, 220)',
              '--slotted-tone-warning-text': 'rgb(150, 90, 0)',
              ...tokens,
            } as CSSProperties
          }
        >
          <StatCardGroup form="panel">
            <Figure label="Open" note="Of a total line" value={38000} />
            <Figure attention={attention} label="Overdue" note="3 open" value={4120} />
            <Figure attention={attention} label="Disputed" note="1 open" value={900} />
          </StatCardGroup>
        </div>,
      );

      return [
        ...document.querySelectorAll<HTMLElement>('[data-variant="group"] > [data-ui="stat-card"]'),
      ].map((card) => {
        const ink = (part: string) =>
          getComputedStyle(card.querySelector(`[data-part="${part}"]`)!).color;

        return {
          comparison: ink('comparison'),
          ground: getComputedStyle(card).backgroundColor,
          value: ink('value'),
        };
      });
    };
    const MUTED = 'rgb(90, 90, 90)';
    const CLEAR = 'rgba(0, 0, 0, 0)';

    it('stands on the tone’s surface, its comparison muted, by default', async () => {
      const [plain, lead, row] = await draw({}, 'danger');

      expect(plain).toMatchObject({ comparison: MUTED, ground: CLEAR });
      expect(lead).toEqual({
        comparison: MUTED,
        ground: 'rgb(255, 230, 230)',
        value: 'rgb(200, 0, 0)',
      });
      expect(row).toEqual({ comparison: MUTED, ground: CLEAR, value: 'rgb(200, 0, 0)' });
    });

    it.each([
      ['danger', 'rgb(200, 0, 0)'],
      ['warning', 'rgb(150, 90, 0)'],
    ] as const)('is stated in ink alone when the tokens say so, %s', async (attention, tone) => {
      const [plain, lead, row] = await draw(
        {
          '--slotted-stat-card-attention-comparison-color': 'currentColor',
          '--slotted-stat-card-group-attention-surface': 'transparent',
        },
        attention,
      );

      expect(plain).toMatchObject({ comparison: MUTED, ground: CLEAR });
      expect(lead).toEqual({ comparison: tone, ground: CLEAR, value: tone });
      expect(row).toEqual({ comparison: tone, ground: CLEAR, value: tone });
    });
  });

  /* A 38-character note takes the row's width; beside a delta the row leaves it 29. */
  it('fits labels, values and notes of the longest stated length at 320 pixels', async () => {
    await page.viewport(320, 700);
    /* The finding's frame: a 14 pixel root, a 292 pixel panel and a UI sans of Arial's metrics;
       the frame's fallback face is a tenth wider than any UI face. */
    document.documentElement.style.fontSize = '14px';
    await document.fonts.load("14px 'Liberation Sans'", 'Committed');
    render(
      <StatCardGroup
        style={
          { '--slotted-font-family-sans': "'Liberation Sans'", inlineSize: 292 } as CSSProperties
        }
      >
        <Figure
          label="Committed revenues"
          value={1234567.89}
          note="Of a total line of $1,500,000.00 in Q4"
        />
        <Figure
          delta={-0.073}
          label="Uncollected amount"
          value={1234567.89}
          note="Eleven invoices, four clients"
        />
      </StatCardGroup>,
    );
    const group = document.querySelector<HTMLElement>('[data-variant="group"]')!;

    for (const part of ['label', 'value', 'comparison']) {
      for (const element of group.querySelectorAll<HTMLElement>(`[data-part="${part}"]`)) {
        expect(element.scrollWidth, part).toBeLessThanOrEqual(element.clientWidth + 0.5);
        expect(element.getBoundingClientRect().height, part).toBeLessThan(
          parseFloat(getComputedStyle(element).lineHeight) * 1.5 + 2,
        );
      }
    }

    document.documentElement.style.removeProperty('font-size');
  });

  it('is a grid of tiles on a desk', async () => {
    await page.viewport(1280, 900);
    render(
      <StatCardGroup>
        <Figure label="Open balance" value={38000} note="Of a total line" />
        <Figure label="Overdue" value={4120} note="Three invoices" />
      </StatCardGroup>,
    );
    const group = document.querySelector<HTMLElement>('[data-variant="group"]')!;
    const [first, second] = group.querySelectorAll<HTMLElement>(':scope > [data-ui="stat-card"]');

    expect(group).toHaveAttribute('data-form', 'grid');
    expect(getComputedStyle(first!, '::before').content).not.toBe('none');
    expect(first!.getBoundingClientRect().top).toBeCloseTo(second!.getBoundingClientRect().top, 0);
  });
});

function Figure({
  attention,
  delta,
  label,
  note,
  value,
}: {
  attention?: 'warning' | 'danger';
  delta?: number;
  label: string;
  note: string;
  value: number;
}) {
  return (
    <StatCard
      size="sm"
      {...(attention ? { attention } : {})}
      {...(delta === undefined ? {} : { delta })}
    >
      <StatCardHeader>
        <StatCardLabel>{label}</StatCardLabel>
      </StatCardHeader>
      <StatCardFigure>
        <StatCardValue value={value} />
        {delta === undefined ? null : <StatCardDelta />}
        <StatCardComparison>{note}</StatCardComparison>
      </StatCardFigure>
    </StatCard>
  );
}
