import { createContext, useContext } from 'react';

import type {
  ImageCropperDefaults,
  ImageCropperDefaultsProviderProps,
  ImageCropperGrid,
} from './image-cropper.types';

export interface ResolvedImageCropperDefaults extends ImageCropperDefaults {
  grid: ImageCropperGrid;
  maxZoom: number;
  zoomStep: number;
}

const FALLBACK: ResolvedImageCropperDefaults = { grid: 'auto', maxZoom: 4, zoomStep: 0.25 };

const ImageCropperDefaultsContext = createContext<ResolvedImageCropperDefaults>(FALLBACK);

/** What a cropper renders as here, before it states anything of its own. */
export function useImageCropperDefaults(): ResolvedImageCropperDefaults {
  return useContext(ImageCropperDefaultsContext);
}

/** Sets the zoom, the grid and the words once, for every cropper under it. */
export function ImageCropperDefaultsProvider({
  children,
  ...defaults
}: ImageCropperDefaultsProviderProps) {
  const inherited = useImageCropperDefaults();

  return (
    <ImageCropperDefaultsContext.Provider
      value={{
        grid: defaults.grid ?? inherited.grid,
        maxZoom: defaults.maxZoom ?? inherited.maxZoom,
        messages: defaults.messages ?? inherited.messages,
        zoomStep: defaults.zoomStep ?? inherited.zoomStep,
      }}
    >
      {children}
    </ImageCropperDefaultsContext.Provider>
  );
}
