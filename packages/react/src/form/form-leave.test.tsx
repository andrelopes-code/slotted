import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useEffect, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { NumberField } from '../number-field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import { TextField } from '../text-field';
import { Form } from './form';
import type { FormLeaveBlocker } from './form.types';

const isOpen = () =>
  document.querySelector('[data-ui="dialog"]')?.hasAttribute('data-open') ?? false;

function edit(label: string, value: string) {
  fireEvent.input(screen.getByLabelText(label), { target: { value } });
}

function CustomerForm(props: {
  guard: boolean | FormLeaveBlocker;
  onSubmit?: () => Promise<void>;
  onDirtyChange?: (dirty: boolean) => void;
}) {
  return (
    <Form guardUnsaved={props.guard} onDirtyChange={props.onDirtyChange} onSubmit={props.onSubmit}>
      <label>
        Customer name <input defaultValue="Northwind Traders" name="customer" />
      </label>
      <label>
        Credit limit <input defaultValue="5000" name="limit" />
      </label>
      <button type="reset">Reset</button>
    </Form>
  );
}

describe('Form leave guard', () => {
  afterEach(() => {
    delete (window as { navigation?: unknown }).navigation;
  });

  it('opens on a blocked navigation with each change, and keeps editing on Escape', async () => {
    const blocker = { state: 'unblocked', proceed: vi.fn(), reset: vi.fn() };
    const { rerender } = render(<CustomerForm guard={blocker} />);

    edit('Customer name', 'Northwind Trading');
    edit('Credit limit', '7500');
    rerender(<CustomerForm guard={{ ...blocker, state: 'blocked' }} />);
    await waitFor(() => expect(isOpen()).toBe(true));

    expect(screen.getByRole('alertdialog')).toHaveAccessibleName('Leave without saving?');
    expect(screen.getByText('2 changes are not saved.')).toBeInTheDocument();
    expect(
      screen.getByRole('listitem', { name: 'Credit limit: 5000 to 7500' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Keep editing' })).toHaveFocus();

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    await act(async () => {});

    expect(blocker.reset).toHaveBeenCalledTimes(1);
    expect(blocker.proceed).not.toHaveBeenCalled();
    expect(isOpen()).toBe(false);
  });

  it('sees an edit of a controlled field, and lets go once the save is accepted', async () => {
    const onDirtyChange = vi.fn();
    const onSubmit = vi.fn(() => Promise.resolve());

    function Controlled() {
      const [name, setName] = useState('');
      const [limit, setLimit] = useState<number | null>(null);

      useEffect(() => {
        setName('Northwind Traders');
        setLimit(5000);
      }, []);

      return (
        <Form guardUnsaved onDirtyChange={onDirtyChange} onSubmit={onSubmit}>
          <TextField
            aria-label="Customer name"
            name="customer"
            onValueChange={setName}
            value={name}
          />
          <NumberField
            aria-label="Credit limit"
            name="limit"
            onValueChange={setLimit}
            value={limit}
          />
          <button type="submit">Save</button>
        </Form>
      );
    }
    render(<Controlled />);
    const leaving = () => {
      const event = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);

      return event.defaultPrevented;
    };
    fireEvent.pointerDown(screen.getByLabelText('Customer name'));
    await act(() => new Promise((resolve) => setTimeout(resolve, 60)));
    expect(leaving()).toBe(false);

    fireEvent.change(screen.getByLabelText('Customer name'), { target: { value: 'Contoso' } });
    expect(screen.getByLabelText('Customer name')).toHaveValue('Contoso');
    expect(leaving()).toBe(true);
    expect(onDirtyChange.mock.calls).toEqual([[true]]);

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() => expect(onDirtyChange.mock.calls).toEqual([[true], [false]]));
    expect(leaving()).toBe(false);
  });

  it('sees a choice made in a list drawn outside the form', async () => {
    const onDirtyChange = vi.fn();
    render(
      <Form guardUnsaved onDirtyChange={onDirtyChange}>
        <Select defaultValue="north" name="region">
          <SelectTrigger aria-label="Region">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="north">North</SelectItem>
            <SelectItem value="south">South</SelectItem>
          </SelectContent>
        </Select>
      </Form>,
    );
    fireEvent.click(screen.getByRole('combobox', { name: 'Region' }));
    const option = await screen.findByRole('option', { name: 'South' });
    fireEvent.pointerDown(option);
    fireEvent.click(option);

    await waitFor(() => expect(onDirtyChange.mock.calls).toEqual([[true]]));
  });

  it('discards and goes on', () => {
    const blocker = { state: 'unblocked', proceed: vi.fn(), reset: vi.fn() };
    const { rerender } = render(<CustomerForm guard={blocker} />);

    edit('Credit limit', '7500');
    rerender(<CustomerForm guard={{ ...blocker, state: 'blocked' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Discard changes' }));

    expect(blocker.proceed).toHaveBeenCalledTimes(1);
  });

  it('saves, then goes on; a failed save stays and says so', async () => {
    const blocker = { state: 'unblocked', proceed: vi.fn(), reset: vi.fn() };
    const onSubmit = vi
      .fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error('503'))
      .mockResolvedValueOnce(undefined);
    const { rerender } = render(<CustomerForm guard={blocker} onSubmit={onSubmit} />);

    edit('Credit limit', '7500');
    rerender(<CustomerForm guard={{ ...blocker, state: 'blocked' }} onSubmit={onSubmit} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save and leave' }));
    });
    await waitFor(() => expect(isOpen()).toBe(true));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'The changes could not be saved. Try again.',
    );
    expect(blocker.proceed).not.toHaveBeenCalled();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Save and leave' }));
    });

    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(blocker.proceed).toHaveBeenCalledTimes(1);
  });

  it('holds a link the reader follows, through the Navigation API', async () => {
    const navigation = Object.assign(new EventTarget(), { navigate: vi.fn(), traverseTo: vi.fn() });

    (window as { navigation?: unknown }).navigation = navigation;
    render(<CustomerForm guard />);
    edit('Customer name', '');

    const event = Object.assign(new Event('navigate', { cancelable: true }), {
      navigationType: 'push',
      destination: { url: 'https://northwind.test/orders', key: null },
      hashChange: false,
      userInitiated: true,
      sourceElement: null,
      downloadRequest: null,
    });

    act(() => {
      navigation.dispatchEvent(event);
    });

    expect(event.defaultPrevented).toBe(true);
    await waitFor(() => expect(isOpen()).toBe(true));
    expect(
      screen.getByRole('listitem', { name: 'Customer name: Northwind Traders to Empty' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Save and leave' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Discard changes' }));

    expect(navigation.navigate).toHaveBeenCalledWith('https://northwind.test/orders', {
      history: 'auto',
    });
  });

  it('reports turning edited and back', async () => {
    const onDirtyChange = vi.fn();

    render(<CustomerForm guard onDirtyChange={onDirtyChange} />);
    edit('Credit limit', '7500');
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
      await new Promise((resolve) => setTimeout(resolve));
    });

    expect(onDirtyChange.mock.calls).toEqual([[true], [false]]);
  });
});
