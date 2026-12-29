import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { SlottedProvider } from '../i18n';
import {
  ImageCropper,
  ImageCropperControls,
  ImageCropperFlip,
  ImageCropperPreview,
  ImageCropperReset,
  ImageCropperRotate,
  ImageCropperStage,
  ImageCropperStraighten,
  useImageCropper,
} from './index';
import type { ImageCrop, ImageCropperProps } from './index';

const CROP: ImageCrop = {
  x: 100,
  y: 0,
  width: 400,
  height: 400,
  rotation: 0,
  flipX: false,
  flipY: false,
};

describe('opening a picture', () => {
  it('asks for the largest crop once, and says why', () => {
    const onValueChange = vi.fn();
    render(<ImageCropper aspectRatio={1} onValueChange={onValueChange} src="a.png" />);
    expect(root()).toHaveAttribute('aria-busy', 'true');
    expect(onValueChange).not.toHaveBeenCalled();

    open(1200, 800);

    expect(root()).not.toHaveAttribute('aria-busy');
    expect(onValueChange).toHaveBeenCalledOnce();
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ x: 200, y: 0, width: 800, height: 800 }),
      expect.objectContaining({ reason: 'programmatic' }),
    );
  });

  it('keeps a crop saved before, and asks for nothing', () => {
    const onValueChange = vi.fn();
    render(
      <ImageCropper
        aspectRatio={1}
        defaultValue={CROP}
        onValueChange={onValueChange}
        src="a.png"
      />,
    );
    open(1200, 800);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(slider('Crop position')).toHaveAttribute('aria-valuetext', '13% across, 0% down');
  });

  it('gives the next picture a crop of its own', () => {
    const onValueChange = vi.fn();
    const props = { aspectRatio: 1, defaultValue: CROP, onValueChange };
    const { rerender } = render(<ImageCropper {...props} src="a.png" />);
    open(1200, 800);

    rerender(<ImageCropper {...props} src="b.png" />);
    expect(root()).toHaveAttribute('data-loading');
    open(1000, 1000);

    expect(onValueChange.mock.lastCall?.[0]).toMatchObject({ x: 0, y: 0, width: 1000 });
  });

  it('says that a picture did not open, and offers no control', () => {
    const onOpenError = vi.fn();
    render(<ImageCropper onOpenError={onOpenError} src="a.heic" />);
    fireEvent.error(document.querySelector('img')!);

    expect(onOpenError).toHaveBeenCalledOnce();
    expect(screen.getByRole('alert')).toHaveTextContent('This picture didn’t open');
    expect(screen.getByRole('button', { name: 'Rotate left' })).toBeDisabled();
  });
});

describe('the value', () => {
  it('stays where the application holds it', () => {
    const onValueChange = vi.fn();
    render(<ImageCropper aspectRatio={1} onValueChange={onValueChange} src="a.png" value={CROP} />);
    open(1200, 800);
    fireEvent.keyDown(slider('Crop position'), { key: 'ArrowRight' });

    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ x: 104 }),
      expect.objectContaining({ reason: 'keyboard' }),
    );
    expect(slider('Crop position')).toHaveAttribute('aria-valuenow', '13');
  });

  it('is brought to a ratio that changes', () => {
    const onValueChange = vi.fn();
    const props = { onValueChange, src: 'a.png' };
    const { rerender } = render(<ImageCropper {...props} aspectRatio={1} />);
    open(1200, 800);
    rerender(<ImageCropper {...props} aspectRatio={2} />);

    expect(onValueChange.mock.lastCall?.[0]).toMatchObject({
      x: 0,
      y: 100,
      width: 1200,
      height: 600,
    });
  });

  it('commits once for each key', () => {
    const onValueCommit = vi.fn();
    render(<ImageCropper aspectRatio={1} onValueCommit={onValueCommit} src="a.png" />);
    open(1200, 800);
    fireEvent.keyDown(slider('Crop position'), { key: '+' });

    expect(onValueCommit).toHaveBeenCalledOnce();
    expect(onValueCommit).toHaveBeenCalledWith(expect.objectContaining({ width: 640 }));
  });
});

describe('the controls', () => {
  it('turn, mirror and give the first crop back', () => {
    render(<Editor />);
    open(1200, 800);
    expect(screen.getByRole('button', { name: 'Reset' })).toHaveAttribute('aria-disabled', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Rotate right' }));
    fireEvent.click(screen.getByRole('button', { name: 'Flip horizontally' }));
    expect(read()).toMatchObject({ rotation: -90, flipX: true });
    expect(screen.getByRole('button', { name: 'Flip horizontally' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(read()).toMatchObject({ rotation: 0, flipX: false, width: 800 });
  });

  it('level the picture by whole degrees from the keyboard, and stop at 45', () => {
    render(<Editor />);
    open(1200, 800);
    const ruler = slider('Straighten');
    fireEvent.keyDown(ruler, { key: 'ArrowRight' });
    expect(read()).toMatchObject({ rotation: 1 });

    for (let press = 0; press < 12; press += 1) {
      fireEvent.keyDown(ruler, { key: 'ArrowRight', shiftKey: true });
    }
    expect(read()).toMatchObject({ rotation: 45 });
    expect(ruler).toHaveAttribute('aria-valuetext', '45°');
  });

  it('give the crop back when the ruler comes back to the level', () => {
    render(<Editor defaultValue={{ ...CROP, x: 0, width: 780, height: 780 }} />);
    open(1200, 800);
    const start = read();
    const ruler = slider('Straighten');
    for (let press = 0; press < 5; press += 1) fireEvent.keyDown(ruler, { key: 'ArrowRight' });
    expect(read()).not.toEqual(start);
    for (let press = 0; press < 5; press += 1) fireEvent.keyDown(ruler, { key: 'ArrowLeft' });

    expect(read()).toEqual(start);
  });

  it('take no focus before the picture is open', () => {
    render(<ImageCropper aspectRatio={1} src="a.png" />);
    expect(screen.getByRole('button', { name: 'Zoom out' })).toBeDisabled();

    open(1200, 800);

    expect(screen.getByRole('button', { name: 'Zoom out' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('stay off without a picture, and off when the application says so', () => {
    render(
      <ImageCropper aspectRatio={1} src="a.png">
        <ImageCropperStage />
        <ImageCropperRotate disabled={false} />
        <ImageCropperFlip disabled />
      </ImageCropper>,
    );
    expect(screen.getByRole('button', { name: 'Rotate right' })).toBeDisabled();

    open(1200, 800);

    expect(screen.getByRole('button', { name: 'Rotate right' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Flip horizontally' })).toBeDisabled();
  });

  it('leave a disabled cropper alone', () => {
    const onValueCommit = vi.fn();
    render(<ImageCropper aspectRatio={1} disabled onValueCommit={onValueCommit} src="a.png" />);
    open(1200, 800);
    fireEvent.keyDown(slider('Crop position'), { key: 'ArrowRight' });

    expect(onValueCommit).not.toHaveBeenCalled();
    expect(slider('Crop position')).toHaveAttribute('tabindex', '-1');
  });
});

describe('a free ratio', () => {
  it('has two edges that the arrows move', () => {
    render(<Editor aspectRatio={undefined} defaultValue={CROP} />);
    open(1200, 800);
    fireEvent.keyDown(slider('Crop width'), { key: 'ArrowRight', shiftKey: true });
    fireEvent.keyDown(slider('Crop height'), { key: 'ArrowDown' });

    expect(read()).toMatchObject({ x: 100, y: 0, width: 440, height: 404 });
    expect(slider('Crop width')).toHaveAttribute('aria-valuetext', '440 pixels');
  });

  it('has no handle once the ratio is fixed', () => {
    render(<ImageCropper aspectRatio={1} src="a.png" />);

    expect(document.querySelector('[data-handle]')).toBeNull();
  });
});

it('speaks the language in force', () => {
  render(
    <SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
      <ImageCropper src="a.png" />
    </SlottedProvider>,
  );

  // language: pt-BR
  expect(screen.getByRole('group', { name: 'Recortar imagem' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Girar para a esquerda' })).toBeInTheDocument();
  // language: en-US
});

/** Every control, and a part of the application's own that prints the value. */
function Editor(props: Partial<ImageCropperProps>) {
  const [value, setValue] = useState<ImageCrop | null>(null);

  return (
    <ImageCropper aspectRatio={1} onValueChange={setValue} src="a.png" {...props}>
      <ImageCropperStage />
      <ImageCropperStraighten />
      <ImageCropperControls>
        <ImageCropperRotate />
        <ImageCropperFlip />
        <ImageCropperReset />
      </ImageCropperControls>
      <ImageCropperPreview />
      <Printed fallback={value} />
    </ImageCropper>
  );
}

function Printed({ fallback }: { readonly fallback: ImageCrop | null }) {
  const { value } = useImageCropper();

  return <output data-testid="value">{JSON.stringify(value ?? fallback)}</output>;
}

function read(): ImageCrop {
  return JSON.parse(screen.getByTestId('value').textContent) as ImageCrop;
}

function root(): HTMLElement {
  return document.querySelector<HTMLElement>('[data-ui="image-cropper"]')!;
}

function slider(name: string): HTMLElement {
  return screen.getByRole('slider', { name });
}

/** The document has no pictures here: the size is written, and the event is fired. */
function open(naturalWidth: number, naturalHeight: number) {
  const picture = root().querySelector('[data-part="stage"] img')!;
  Object.defineProperties(picture, {
    naturalWidth: { configurable: true, value: naturalWidth },
    naturalHeight: { configurable: true, value: naturalHeight },
  });
  fireEvent.load(picture);
}
