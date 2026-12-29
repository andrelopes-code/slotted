import imageCropperTokens from '@slotted/styles/image-cropper/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

const IMAGE_CROPPER_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-image-cropper-ground':
    'The ground of the stage, around the picture. Dark in every scheme.',
  '--slotted-image-cropper-shade':
    'The veil over what the crop leaves out. It thins while the picture moves.',
  '--slotted-image-cropper-edge': 'The line of the crop, its handles and its thirds.',
  '--slotted-image-cropper-inset': 'The least distance between the crop and the edge of the stage.',
  '--slotted-image-cropper-radius': 'The corner of the stage.',
  '--slotted-image-cropper-frame-radius':
    'The corner of a rectangular crop, as it is drawn. The file keeps its square corners.',
  '--slotted-image-cropper-stage-ratio': 'Width over height of the stage.',
  '--slotted-image-cropper-stage-max-size':
    'The tallest the stage gets. The controls end where the stage ends.',
  '--slotted-image-cropper-preview-size': 'The width of a preview.',
  '--slotted-image-cropper-tick': 'The height of a mark of the ruler.',
  '--slotted-image-cropper-needle': 'The color of the needle the ruler moves under.',
};

export const REACT_IMAGE_CROPPER_TOKENS = (imageCropperTokens as readonly string[]).map((name) => ({
  name,
  purpose: IMAGE_CROPPER_TOKEN_PURPOSES[name] ?? 'A theme decision ImageCropper reads.',
}));

const imports: ReferenceImport = {
  source: "import { ImageCropper } from '@slotted/react/image-cropper';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: true,
    purpose:
      'The group, named by its aria-label or by the catalog. It carries data-ui="image-cropper", the shape and the state of the picture.',
  },
  {
    part: 'stage',
    element: 'div',
    required: true,
    purpose:
      'The ground the picture is worked on. It takes the drag, the pinch and the wheel, and clips what goes past it.',
  },
  {
    part: 'picture',
    element: 'img',
    required: true,
    purpose:
      'The picture itself, placed by a transform. It is decorative: the frame says where the crop stands.',
  },
  {
    part: 'viewport',
    element: 'div',
    required: true,
    purpose: 'The box of the crop, on whole pixels of the screen.',
  },
  {
    part: 'frame',
    element: 'div',
    required: true,
    purpose:
      'The edge of the crop and the veil outside it. It is the control the arrow keys move, a slider over two axes.',
  },
  {
    part: 'grid',
    element: 'div',
    required: false,
    purpose: 'The thirds, drawn while the crop moves.',
  },
  {
    part: 'handle',
    element: 'div',
    required: false,
    purpose:
      'Eight handles, while no aspectRatio is set. The end edge and the bottom edge are the sliders of the width and the height.',
  },
  {
    part: 'size',
    element: 'div',
    required: false,
    purpose: 'Width by height of a free crop in pixels of the picture, drawn while it changes.',
  },
  {
    part: 'status',
    element: 'div',
    required: false,
    purpose: 'Says that the picture is opening, or that it did not open.',
  },
  {
    part: 'controls',
    element: 'div',
    required: false,
    purpose: 'The row under the stage. Empty, it draws the turn, the mirror and the zoom.',
  },
  {
    part: 'zoom',
    element: 'div',
    required: false,
    purpose: 'A slider between a button that zooms out and one that zooms in.',
  },
  {
    part: 'straighten',
    element: 'div',
    required: false,
    purpose: 'The angle: a ruler from -45 to 45 degrees that moves under a needle.',
  },
  {
    part: 'ruler',
    element: 'div',
    required: false,
    purpose:
      'The scale of the angle, over a native range. A double press on it sets the angle back to 0.',
  },
  {
    part: 'angle',
    element: 'span',
    required: false,
    purpose: 'The angle in degrees, over the needle.',
  },
  { part: 'rotate', element: 'button', required: false, purpose: 'Turns the picture a quarter.' },
  {
    part: 'flip',
    element: 'button',
    required: false,
    purpose: 'Mirrors the picture, and says so with aria-pressed.',
  },
  {
    part: 'reset',
    element: 'button',
    required: false,
    purpose: 'Back to the crop the picture opened with.',
  },
  {
    part: 'preview',
    element: 'div',
    required: false,
    purpose:
      'The crop as the application will draw it, at any size. It costs one more img and no copy of the pixels.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'avatar',
    title: 'A picture for a profile',
    note: 'Drag the picture under the circle, pinch or turn the wheel to zoom, then save: the avatar is what the circle held.',
    snippet: defineSnippet({
      id: 'image-cropper-react-avatar',
      language: 'tsx',
      label: 'A picture for a profile',
      source:
        '<>\n  <ImageCropper handle={cropper} shape="circle" src={photo} />\n  <Button onClick={() => void save()}>Save picture</Button>\n</>;',
    }),
  },
  {
    id: 'ratio',
    title: 'One picture, three formats',
    note: 'Switch the format: the frame changes shape in one movement and the subject stays at its center.',
    snippet: defineSnippet({
      id: 'image-cropper-react-ratio',
      language: 'tsx',
      label: 'One picture, three formats',
      source: '<ImageCropper aspectRatio={16 / 9} src={photo} />;',
    }),
  },
  {
    id: 'free',
    title: 'A crop of any shape',
    note: 'Pull a corner or an edge. On release the area chosen grows to fill the stage; the size is written in pixels of the picture.',
    snippet: defineSnippet({
      id: 'image-cropper-react-free',
      language: 'tsx',
      label: 'A crop of any shape',
      source: '<ImageCropper defaultValue={saved} minHeight={200} minWidth={200} src={photo} />;',
    }),
  },
  {
    id: 'straighten',
    title: 'Level, turned and mirrored',
    note: 'Drag the ruler: the picture leans and stays over every corner of the frame. A double press on the ruler sets it back to 0.',
    snippet: defineSnippet({
      id: 'image-cropper-react-straighten',
      language: 'tsx',
      label: 'Level, turned and mirrored',
      source:
        '<ImageCropper aspectRatio={4 / 3} src={photo}>\n  <ImageCropperStage />\n  <ImageCropperStraighten />\n  <ImageCropperControls>\n    <ImageCropperRotate direction="counterclockwise" />\n    <ImageCropperFlip />\n    <ImageCropperReset />\n  </ImageCropperControls>\n</ImageCropper>;',
    }),
  },
  {
    id: 'preview',
    title: 'The sizes it will be drawn at',
    note: 'Move the picture: the three previews follow it on the same frame.',
    snippet: defineSnippet({
      id: 'image-cropper-react-preview',
      language: 'tsx',
      label: 'The sizes it will be drawn at',
      source:
        '<ImageCropper shape="circle" src={photo}>\n  <ImageCropperStage />\n  <ImageCropperControls />\n  <ImageCropperPreview />\n</ImageCropper>;',
    }),
  },
  {
    id: 'contain',
    title: 'A wide logo in a square',
    note: 'The whole logo stands inside the crop, and the file has ground above and below it. Zoom in and it covers the square again.',
    snippet: defineSnippet({
      id: 'image-cropper-react-contain',
      language: 'tsx',
      label: 'A wide logo in a square',
      source: '<ImageCropper aspectRatio={1} fit="contain" src={logo} />;',
    }),
  },
  {
    id: 'upload',
    title: 'In a dialog',
    note: 'Open the dialog, move the picture and save. The stage is measured from layout, so the opening animation does not shift the crop.',
    snippet: defineSnippet({
      id: 'image-cropper-react-upload',
      language: 'tsx',
      label: 'In a dialog',
      source:
        '<Dialog onOpenChange={setOpen} open={open}>\n  <DialogContent>\n    <DialogHeader>\n      <DialogTitle>Crop photo</DialogTitle>\n      <DialogClose />\n    </DialogHeader>\n    <DialogBody>{photo && <ImageCropper handle={cropper} shape="circle" src={photo} />}</DialogBody>\n    <DialogFooter>\n      <Button onClick={() => void save()}>Save photo</Button>\n    </DialogFooter>\n  </DialogContent>\n</Dialog>;',
    }),
  },
  {
    id: 'controlled',
    title: 'The crop your application holds',
    note: 'Press a place: the picture moves there. Drag it, and the numbers follow.',
    snippet: defineSnippet({
      id: 'image-cropper-react-controlled',
      language: 'tsx',
      label: 'The crop your application holds',
      source:
        '<ImageCropper aspectRatio={4 / 3} onValueChange={setCrop} src={photo} value={crop} />;',
    }),
  },
  {
    id: 'minimum',
    title: 'No smaller than the page needs',
    note: 'Zoom in: it stops where the crop is 1280 pixels wide.',
    snippet: defineSnippet({
      id: 'image-cropper-react-minimum',
      language: 'tsx',
      label: 'No smaller than the page needs',
      source: '<ImageCropper aspectRatio={16 / 9} minWidth={1280} src={photo} />;',
    }),
  },
  {
    id: 'custom-control',
    title: 'A control of your own',
    note: 'The three levels read the zoom and set it. The stage keeps the drag, the pinch and the keys.',
    snippet: defineSnippet({
      id: 'image-cropper-react-custom-control',
      language: 'tsx',
      label: 'A control of your own',
      source: 'const { disabled, zoom, zoomTo } = useImageCropper();',
    }),
  },
  {
    id: 'states',
    title: 'Loading, disabled and not opened',
    note: 'A picture the browser cannot read says so in the place of the picture, and every control rests.',
    snippet: defineSnippet({
      id: 'image-cropper-react-states',
      language: 'tsx',
      label: 'Loading, disabled and not opened',
      source: '<ImageCropper disabled onOpenError={askForAnother} src={photo} />;',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'The ground, the edge, the corner and the shape of the stage are custom properties.',
    snippet: defineSnippet({
      id: 'image-cropper-react-custom',
      language: 'tsx',
      label: 'The product’s own look',
      source: '<ImageCropper aspectRatio={1} className="brand-cropper" src={photo} />;',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'The thirds stay, the zoom stops at 2, and the reset has a word of the product. The cropper states none of them.',
    snippet: defineSnippet({
      id: 'image-cropper-react-defaults',
      language: 'tsx',
      label: 'Set once for the application',
      source:
        '<ImageCropperDefaultsProvider grid="always" maxZoom={2}>\n  <ImageCropper aspectRatio={3 / 2} src={photo} />\n</ImageCropperDefaultsProvider>;',
    }),
  },
];

export const REACT_IMAGE_CROPPER_DOCS = {
  imageCropper: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'src',
        'string | Blob',
        '—',
        'ImageCropper',
        'The address of the picture, or the File the person chose. The EXIF orientation of a phone’s photo is applied. Another src opens another picture and starts a new crop.',
      ],
      [
        'aspectRatio',
        'number',
        '—',
        'ImageCropper',
        'Width over height of the crop, as in 16 / 9. Without it the crop has handles and the person decides the shape.',
      ],
      [
        'shape',
        "'rect' | 'circle'",
        'rect',
        'ImageCropper',
        'circle draws the crop as an avatar will be drawn, and is square unless aspectRatio says otherwise. The file is a rectangle in both.',
      ],
      [
        'fit',
        "'cover' | 'contain'",
        'cover',
        'ImageCropper',
        'cover keeps the picture over the whole crop. contain lets a wide or a tall picture stand whole inside it, with ground around it.',
      ],
      [
        'value',
        'ImageCrop | null',
        '—',
        'ImageCropper',
        'The crop, owned by the application: { x, y, width, height, rotation, flipX, flipY }, in whole pixels of the picture. null is no crop yet, and the picture opens with the largest one.',
      ],
      [
        'defaultValue',
        'ImageCrop | null',
        '—',
        'ImageCropper',
        'The crop the first picture opens with: one saved before.',
      ],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'ImageCropper',
        'Called on every move with the reason, pointer, keyboard or programmatic, and once when the picture opens. request.cancel() refuses the move.',
      ],
      [
        'onValueCommit',
        '(value) => void',
        '—',
        'ImageCropper',
        'Called once when a gesture ends or a control did its work. Save here, not on every move.',
      ],
      [
        'minWidth',
        'number',
        '1',
        'ImageCropper',
        'The narrowest crop accepted, in pixels of the picture. The zoom and the handles stop there. A smaller picture stays whole and the root carries data-undersized.',
      ],
      [
        'minHeight',
        'number',
        '1',
        'ImageCropper',
        'The lowest crop accepted, in pixels of the picture.',
      ],
      [
        'maxZoom',
        'number',
        '4',
        'ImageCropper',
        'How far the picture zooms in. 1 is the largest crop.',
      ],
      [
        'zoomStep',
        'number',
        '0.25',
        'ImageCropper',
        'How far one press of a zoom button, of + or of - goes.',
      ],
      [
        'grid',
        "'auto' | 'always' | 'none'",
        'auto',
        'ImageCropper',
        'The thirds over the crop. auto draws them while the picture moves.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'ImageCropper',
        'Refuses every gesture and every control. The picture stays drawn.',
      ],
      [
        'crossOrigin',
        "'anonymous' | 'use-credentials'",
        '—',
        'ImageCropper',
        'Needed to export a picture of another origin. Its server must allow the origin of the page, or the file cannot be made.',
      ],
      [
        'onOpenError',
        '() => void',
        '—',
        'ImageCropper',
        'Called when the browser cannot open the picture. The cropper says so in its place.',
      ],
      [
        'handle',
        'Ref<ImageCropperHandle>',
        '—',
        'ImageCropper',
        'Reaches toBlob, zoomTo, rotate, rotateTo, flip and reset.',
      ],
      [
        'messages',
        'PartialMessages<ImageCropperMessages>',
        '—',
        'ImageCropper',
        'Words laid over the catalog, as reset, zoom or error.',
      ],
      [
        'direction',
        "'clockwise' | 'counterclockwise'",
        'clockwise',
        'ImageCropperRotate',
        'Which way the picture turns.',
      ],
      [
        'axis',
        "'horizontal' | 'vertical'",
        'horizontal',
        'ImageCropperFlip',
        'Which way the picture is mirrored, as it is seen on the screen.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'ImageCropperRotate, ImageCropperFlip, ImageCropperReset',
        'Rests one control. All of them rest while the picture is not open.',
      ],
    ]),

    composition: apiRows([
      [
        'toBlob(options)',
        'Promise<Blob>',
        '—',
        'handle, useImageCropper',
        'Cuts the picture and gives the file at the size of the crop. The promise is refused when the picture is not open, or is of another origin that does not allow it.',
      ],
      [
        'type, quality, maxWidth, maxHeight, background',
        'CropImageOptions',
        'the type of the source, 0.92',
        'toBlob',
        'maxWidth and maxHeight reduce the file and never enlarge it. background is the color under a transparent picture, white under JPEG.',
      ],
      [
        'zoomTo, rotate, rotateTo, flip, reset',
        'functions',
        '—',
        'handle, useImageCropper',
        'What the controls of the family call.',
      ],
      [
        'children',
        'ImageCropperStage, ImageCropperStraighten, ImageCropperControls, ImageCropperPreview',
        'the stage and the controls',
        'ImageCropper',
        'The parts in the order you write them, with content of your own between them.',
      ],
      [
        'children',
        'ImageCropperZoom, ImageCropperRotate, ImageCropperFlip, ImageCropperReset',
        'the turn, the mirror and the zoom',
        'ImageCropperControls',
        'The controls of the row.',
      ],
      [
        'useImageCropper()',
        'ImageCropperState',
        '—',
        'a component inside ImageCropper',
        'status, value, size, zoom, maxZoom, undersized, changed, disabled and the actions, for a control of your own.',
      ],
      [
        'cropImage(source, crop, options)',
        'Promise<Blob>',
        '—',
        'the application',
        'Makes the file from a crop saved before, with no cropper on the page.',
      ],
      [
        'ImageCropperDefaultsProvider',
        'ImageCropperDefaults',
        '—',
        'the application',
        'grid, maxZoom, zoomStep and messages for every cropper under it.',
      ],
    ]),
    accessibility: [
      'Everything the drag does, the keyboard does: the frame takes focus, the arrow keys move the crop, Shift moves it ten times as far, + and - zoom, and 0 goes back to the largest crop.',
      'The frame is a slider over two axes, as the area of a color picker. Its value is read as “40% across, 60% down”, because one number cannot say both.',
      'In a free crop the end edge and the bottom edge are sliders that read the width and the height in pixels of the picture.',
      'The zoom and the angle are native ranges, so they keep the keys, the value and the touch gestures of the platform.',
      'A quarter turn is announced politely with the angle. A mirror is the pressed state of its button.',
      'Arrow Right moves the crop to the right in both reading directions: a picture has none. The controls follow the page.',
      'The stage takes the touch, so the page neither scrolls nor reloads under a drag. A wheel with nothing left to zoom scrolls the page.',
      'Handles have a target of 24 pixels, and of 44 under a finger.',
      'The edge is white with a dark hairline on both sides, so it is seen on a bright picture and on a dark one.',
      'Under reduced motion every change is drawn at once.',
    ],
    snippets: [
      defineSnippet({
        id: 'image-cropper-react-save',
        language: 'ts',
        label: 'From the crop to the server',
        source:
          "const save = async () => {\n  const file = await cropper.current?.toBlob({ maxWidth: 512, type: 'image/jpeg' });\n  if (!file) return;\n  const body = new FormData();\n  body.append('photo', file, 'photo.jpg');\n  await fetch('/profile/photo', { body, method: 'POST' });\n};",
      }),
      defineSnippet({
        id: 'image-cropper-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="image-cropper" data-part="root" role="group" aria-label="Crop picture">\n  <div data-part="stage">\n    <img data-part="picture" alt="" />\n    <div data-part="viewport">\n      <div data-part="frame" role="slider" tabIndex={0} aria-label="Crop position"></div>\n    </div>\n  </div>\n  <div data-part="controls">\n    <div data-part="zoom"></div>\n    <button data-part="rotate" aria-label="Rotate right"></button>\n  </div>\n</div>;',
      }),
      defineSnippet({
        id: 'image-cropper-theming',
        language: 'css',
        label: 'The product’s own look, in one class',
        source:
          '.brand-cropper {\n  --slotted-image-cropper-edge: var(--slotted-tone-accent-solid);\n  --slotted-image-cropper-ground: var(--slotted-surface-sunken);\n  --slotted-image-cropper-shade: color-mix(\n    in oklab,\n    var(--slotted-surface-sunken) 80%,\n    transparent\n  );\n  --slotted-image-cropper-radius: 0;\n  --slotted-image-cropper-stage-ratio: 16 / 9;\n}',
      }),
    ],
  },
} as const;
