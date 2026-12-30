import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import type { SelectSelection } from '../select';
import { TextField } from '../text-field';
import { InlineEdit } from './inline-edit';

describe('InlineEdit', () => {
  it('opens on the preview, focuses the field with its text selected, and saves on Enter', () => {
    const onValueChange = vi.fn();
    render(
      <InlineEdit defaultValue="Northwind" label="Company" onValueChange={onValueChange}>
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );
    const preview = screen.getByRole('button', { name: 'Edit Company' });
    expect(preview).toHaveAccessibleDescription('Northwind');

    fireEvent.click(preview);
    const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Company' });
    expect(document.activeElement).toBe(input);
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 9]);

    fireEvent.change(input, { target: { value: 'Northwind Traders' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    return vi.waitFor(() => {
      expect(onValueChange).toHaveBeenCalledWith(
        'Northwind Traders',
        expect.objectContaining({ reason: 'keyboard' }),
      );
      const back = screen.getByRole('button', { name: 'Edit Company' });
      expect(back).toHaveAccessibleDescription('Northwind Traders');
      expect(document.activeElement).toBe(back);
    });
  });

  it('drops the draft on Escape and keeps the saved value', () => {
    const onValueChange = vi.fn();
    render(
      <InlineEdit defaultValue="Northwind" label="Company" onValueChange={onValueChange}>
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit Company' }));
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Typo' } });
    fireEvent.keyDown(input, { key: 'Escape' });

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Edit Company' })).toHaveAccessibleDescription(
      'Northwind',
    );
  });

  it('keeps the draft and says why when the save is refused, then saves once it is accepted', async () => {
    const onCommit = vi
      .fn()
      .mockResolvedValueOnce('That name is taken.')
      .mockResolvedValueOnce(undefined);
    render(
      <InlineEdit defaultValue="Northwind" label="Company" onCommit={onCommit}>
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit Company' }));
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Contoso' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('data-loading');
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('That name is taken.');
    expect(input).toHaveValue('Contoso');
    expect(input).toHaveAccessibleDescription('That name is taken.');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    await vi.waitFor(() =>
      expect(screen.getByRole('button', { name: 'Edit Company' })).toHaveAccessibleDescription(
        'Contoso',
      ),
    );
    expect(onCommit).toHaveBeenLastCalledWith('Contoso', expect.objectContaining({}));
  });

  it('takes no typing while it saves, and keeps the focus in the field', async () => {
    let accept: () => void = () => undefined;
    const onValueChange = vi.fn();
    render(
      <InlineEdit
        defaultValue="Northwind"
        label="Company"
        onCommit={() => new Promise<void>((resolve) => (accept = resolve))}
        onValueChange={onValueChange}
      >
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Edit Company' }));
    const input = screen.getByRole<HTMLInputElement>('textbox');
    fireEvent.change(input, { target: { value: 'Contoso' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(input.readOnly).toBe(true);
    expect(document.activeElement).toBe(input);
    fireEvent.change(input, { target: { value: 'Contoso and more' } });
    expect(input.value).toBe('Contoso');

    await act(async () => accept());
    expect(onValueChange).toHaveBeenCalledWith('Contoso', expect.anything());
  });

  it('hands the error of a save that threw to the application', async () => {
    const error = new Error('offline');
    const onCommitError = vi.fn();
    render(
      <InlineEdit
        defaultValue="Northwind"
        label="Company"
        onCommit={() => Promise.reject(error)}
        onCommitError={onCommitError}
      >
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Edit Company' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    await screen.findByRole('alert');
    expect(onCommitError.mock.calls).toEqual([[error]]);
  });

  it('shows the catalog failure when the save rejects', async () => {
    render(
      <InlineEdit
        defaultValue="Northwind"
        label="Company"
        onCommit={() => Promise.reject(new Error('503'))}
      >
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit Company' }));
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not save. Try again.');
  });

  it('saves when focus leaves for the page, and shows the placeholder for an empty value', async () => {
    const onValueChange = vi.fn();
    render(
      <>
        <InlineEdit label="Notes" onValueChange={onValueChange} placeholder="Add a note">
          {(field) => <TextField {...field} />}
        </InlineEdit>
        <button type="button">Elsewhere</button>
      </>,
    );
    const preview = screen.getByRole('button', { name: 'Edit Notes' });
    expect(preview).toHaveAttribute('data-empty');
    expect(preview).toHaveAccessibleDescription('Add a note');

    fireEvent.click(preview);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ships Friday' } });
    act(() => screen.getByRole('button', { name: 'Elsewhere' }).focus());

    await vi.waitFor(() =>
      expect(onValueChange).toHaveBeenCalledWith(
        'Ships Friday',
        expect.objectContaining({ reason: 'blur' }),
      ),
    );
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Elsewhere' }));
  });

  it('keeps editing while a choice is made in a select list, and saves it on the save button', async () => {
    const onValueChange = vi.fn();
    render(
      <InlineEdit<SelectSelection>
        defaultValue="kestrel"
        label="Carrier"
        onValueChange={onValueChange}
      >
        {({ invalid, onValueChange: change, size, value, ...named }) => (
          <Select invalid={invalid} onValueChange={change} size={size} value={value}>
            <SelectTrigger {...named}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kestrel">Kestrel Freight</SelectItem>
              <SelectItem value="bluewater">Bluewater Logistics</SelectItem>
            </SelectContent>
          </Select>
        )}
      </InlineEdit>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Edit Carrier' }));
    fireEvent.click(screen.getByRole('combobox', { name: 'Carrier' }));
    const option = await screen.findByRole('option', { name: 'Bluewater Logistics' });
    fireEvent.pointerDown(option);
    fireEvent.click(option);

    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await vi.waitFor(() =>
      expect(onValueChange).toHaveBeenCalledWith('bluewater', expect.objectContaining({})),
    );
  });

  it('does not open while disabled, and draws no button while read-only', () => {
    const { rerender } = render(
      <InlineEdit defaultValue="Northwind" disabled label="Company">
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );
    expect(screen.getByRole('button', { name: 'Edit Company' })).toBeDisabled();

    rerender(
      <InlineEdit defaultValue="Northwind" label="Company" readOnly>
        {(field) => <TextField {...field} />}
      </InlineEdit>,
    );

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Northwind')).toBeInTheDocument();
  });
});
