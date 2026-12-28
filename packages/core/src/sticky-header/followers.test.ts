import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { createFollowers } from './followers';

describe('createFollowers', () => {
  let scroller: HTMLElement;
  let root: HTMLElement;

  beforeEach(() => {
    scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    root = document.createElement('header');
    scroller.append(root);
    document.body.append(scroller);
  });

  afterEach(() => {
    scroller.remove();
  });

  it('moves what sticks under the chrome up by what the chrome covers, and puts it back', () => {
    const under = sticky('60px');
    const below = sticky('100px');
    const followers = createFollowers(root, scroller);

    followers.lift(60);

    expect(under.style.top).toBe('0px');
    expect(below.style.top).toBe('40px');

    followers.restore();

    expect(under.style.top).toBe('60px');
    expect(below.style.top).toBe('100px');
  });

  it('leaves alone what does not stick under it', () => {
    const above = sticky('0px');
    const foot = sticky('auto');
    const fixed = sticky('80px');
    fixed.style.position = 'fixed';
    const own = sticky('60px');
    root.append(own);
    const pane = document.createElement('div');
    pane.style.overflowY = 'auto';
    const inner = sticky('60px');
    pane.append(inner);
    scroller.append(pane);
    const followers = createFollowers(root, scroller);

    followers.lift(60);

    expect([above, foot, fixed, own, inner].map((element) => element.style.top)).toEqual([
      '0px',
      'auto',
      '80px',
      '60px',
      '60px',
    ]);
    followers.restore();
  });

  it('takes in what arrived since, and never moves one twice', () => {
    const first = sticky('60px');
    const followers = createFollowers(root, scroller);
    followers.lift(60);

    const second = sticky('140px');
    followers.lift(60);

    expect(first.style.top).toBe('0px');
    expect(second.style.top).toBe('80px');

    followers.restore();

    expect(first.style.top).toBe('60px');
    expect(second.style.top).toBe('140px');
  });

  function sticky(top: string) {
    const element = document.createElement('div');
    element.style.position = 'sticky';
    element.style.top = top;
    scroller.append(element);

    return element;
  }
});
