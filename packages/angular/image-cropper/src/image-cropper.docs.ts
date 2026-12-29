import imageCropperTokens from '@slotted/styles/image-cropper/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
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

export const ANGULAR_IMAGE_CROPPER_TOKENS = (imageCropperTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: IMAGE_CROPPER_TOKEN_PURPOSES[name] ?? 'A theme decision ImageCropper reads.',
  }),
);

const imports: ReferenceImport = {
  source: "import { SlImageCropper } from '@slotted/angular/image-cropper';",
  selector: '[slImageCropper]',
  exportAs: 'slImageCropper',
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
      id: 'image-cropper-angular-avatar',
      language: 'angular',
      label: 'A picture for a profile',
      source:
        '<div #cropper="slImageCropper" slImageCropper shape="circle" [src]="photo"></div>\n<button slButton (click)="save(cropper)">Save picture</button>',
    }),
  },
  {
    id: 'ratio',
    title: 'One picture, three formats',
    note: 'Switch the format: the frame changes shape in one movement and the subject stays at its center.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-ratio',
      language: 'angular',
      label: 'One picture, three formats',
      source: '<div slImageCropper [aspectRatio]="16 / 9" [src]="photo"></div>',
    }),
  },
  {
    id: 'free',
    title: 'A crop of any shape',
    note: 'Pull a corner or an edge. On release the area chosen grows to fill the stage; the size is written in pixels of the picture.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-free',
      language: 'angular',
      label: 'A crop of any shape',
      source:
        '<div slImageCropper [minHeight]="200" [minWidth]="200" [src]="photo" [(value)]="crop"></div>',
    }),
  },
  {
    id: 'straighten',
    title: 'Level, turned and mirrored',
    note: 'Drag the ruler: the picture leans and stays over every corner of the frame. A double press on the ruler sets it back to 0.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-straighten',
      language: 'angular',
      label: 'Level, turned and mirrored',
      source:
        '<div slImageCropper [aspectRatio]="4 / 3" [src]="photo">\n  <div slImageCropperStage></div>\n  <div slImageCropperStraighten></div>\n  <div slImageCropperControls>\n    <button slImageCropperRotate direction="counterclockwise"></button>\n    <button slImageCropperFlip></button>\n    <button slImageCropperReset></button>\n  </div>\n</div>',
    }),
  },
  {
    id: 'preview',
    title: 'The sizes it will be drawn at',
    note: 'Move the picture: the three previews follow it on the same frame.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-preview',
      language: 'angular',
      label: 'The sizes it will be drawn at',
      source:
        '<div slImageCropper shape="circle" [src]="photo">\n  <div slImageCropperStage></div>\n  <div slImageCropperControls></div>\n  <div slImageCropperPreview></div>\n</div>',
    }),
  },
  {
    id: 'contain',
    title: 'A wide logo in a square',
    note: 'The whole logo stands inside the crop, and the file has ground above and below it. Zoom in and it covers the square again.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-contain',
      language: 'angular',
      label: 'A wide logo in a square',
      source: '<div slImageCropper fit="contain" [aspectRatio]="1" [src]="logo"></div>',
    }),
  },
  {
    id: 'upload',
    title: 'In a dialog',
    note: 'Open the dialog, move the picture and save. The stage is measured from layout, so the opening animation does not shift the crop.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-upload',
      language: 'angular',
      label: 'In a dialog',
      source:
        '<sl-dialog [(open)]="open">\n  <header slDialogHeader>\n    <h2 slDialogTitle>Crop photo</h2>\n    <button slDialogClose></button>\n  </header>\n  <div slDialogBody>\n    @if (photo(); as file) {\n      <div slImageCropper shape="circle" [src]="file"></div>\n    }\n  </div>\n  <footer slDialogFooter><button slButton (click)="save()">Save photo</button></footer>\n</sl-dialog>',
    }),
  },
  {
    id: 'controlled',
    title: 'The crop your application holds',
    note: 'Press a place: the picture moves there. Drag it, and the numbers follow.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-controlled',
      language: 'angular',
      label: 'The crop your application holds',
      source: '<div slImageCropper [aspectRatio]="4 / 3" [src]="photo" [(value)]="crop"></div>',
    }),
  },
  {
    id: 'minimum',
    title: 'No smaller than the page needs',
    note: 'Zoom in: it stops where the crop is 1280 pixels wide.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-minimum',
      language: 'angular',
      label: 'No smaller than the page needs',
      source: '<div slImageCropper [aspectRatio]="16 / 9" [minWidth]="1280" [src]="photo"></div>',
    }),
  },
  {
    id: 'custom-control',
    title: 'A control of your own',
    note: 'The three levels read the zoom and set it. The stage keeps the drag, the pinch and the keys.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-custom-control',
      language: 'ts',
      label: 'A control of your own',
      source:
        'class ZoomLevels {\n  readonly cropper = injectImageCropper();\n  readonly level = computed(() => String(Math.round(this.cropper.zoom())));\n}',
    }),
  },
  {
    id: 'states',
    title: 'Loading, disabled and not opened',
    note: 'A picture the browser cannot read says so in the place of the picture, and every control rests.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-states',
      language: 'angular',
      label: 'Loading, disabled and not opened',
      source: '<div slImageCropper disabled [src]="photo" (openError)="askForAnother()"></div>',
    }),
  },
  {
    id: 'custom',
    title: 'The product’s own look',
    note: 'The ground, the edge, the corner and the shape of the stage are custom properties.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-custom',
      language: 'angular',
      label: 'The product’s own look',
      source: '<div slImageCropper class="brand-cropper" [aspectRatio]="1" [src]="photo"></div>',
    }),
  },
  {
    id: 'defaults',
    title: 'Set once for the application',
    note: 'The thirds stay, the zoom stops at 2, and the reset has a word of the product. The cropper states none of them.',
    snippet: defineSnippet({
      id: 'image-cropper-angular-defaults',
      language: 'ts',
      label: 'Set once for the application',
      source: "const providers = [provideImageCropperDefaults({ grid: 'always', maxZoom: 2 })];",
    }),
  },
];

const events: EventRow[] = [
  {
    name: 'valueChange',
    payload: 'ImageCrop | null',
    when: 'The write-back half of [(value)], on every move and once when the picture opens.',
  },
  {
    name: 'valueChangeRequest',
    payload: 'ChangeRequest<ImageCrop | null>',
    when: 'Before the crop moves, with the reason: pointer, keyboard or programmatic. cancel() refuses the move.',
  },
  {
    name: 'valueCommit',
    payload: 'ImageCrop',
    when: 'Once when a gesture ends or a control did its work. Save here, not on every move.',
  },
  {
    name: 'openError',
    payload: 'void',
    when: 'The browser cannot open the picture. The cropper says so in its place.',
  },
];

export const ANGULAR_IMAGE_CROPPER_DOCS = {
  imageCropper: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'src',
        'string | Blob',
        '—',
        'slImageCropper',
        'The address of the picture, or the File the person chose. The EXIF orientation of a phone’s photo is applied. Another src opens another picture and starts a new crop.',
      ],
      [
        'aspectRatio',
        'number',
        '—',
        'slImageCropper',
        'Width over height of the crop, as in 16 / 9. Without it the crop has handles and the person decides the shape.',
      ],
      [
        'shape',
        "'rect' | 'circle'",
        'rect',
        'slImageCropper',
        'circle draws the crop as an avatar will be drawn, and is square unless aspectRatio says otherwise. The file is a rectangle in both.',
      ],
      [
        'fit',
        "'cover' | 'contain'",
        'cover',
        'slImageCropper',
        'cover keeps the picture over the whole crop. contain lets a wide or a tall picture stand whole inside it, with ground around it.',
      ],
      [
        'value',
        'model<ImageCrop | null>',
        'null',
        'slImageCropper',
        'The crop, two-way with [(value)]: { x, y, width, height, rotation, flipX, flipY }, in whole pixels of the picture. A crop saved before opens the picture with it. null is no crop yet, and the picture opens with the largest one.',
      ],
      [
        'minWidth',
        'number',
        '1',
        'slImageCropper',
        'The narrowest crop accepted, in pixels of the picture. The zoom and the handles stop there. A smaller picture stays whole and the root carries data-undersized.',
      ],
      [
        'minHeight',
        'number',
        '1',
        'slImageCropper',
        'The lowest crop accepted, in pixels of the picture.',
      ],
      [
        'maxZoom',
        'number',
        '4',
        'slImageCropper',
        'How far the picture zooms in. 1 is the largest crop.',
      ],
      [
        'zoomStep',
        'number',
        '0.25',
        'slImageCropper',
        'How far one press of a zoom button, of + or of - goes.',
      ],
      [
        'grid',
        "'auto' | 'always' | 'none'",
        'auto',
        'slImageCropper',
        'The thirds over the crop. auto draws them while the picture moves.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slImageCropper',
        'Refuses every gesture and every control. The picture stays drawn.',
      ],
      [
        'crossOrigin',
        "'anonymous' | 'use-credentials'",
        '—',
        'slImageCropper',
        'Needed to export a picture of another origin. Its server must allow the origin of the page, or the file cannot be made.',
      ],
      [
        'messages',
        'PartialMessages<ImageCropperMessages>',
        '—',
        'slImageCropper',
        'Words laid over the catalog, as reset, zoom or error.',
      ],
      [
        'direction',
        "'clockwise' | 'counterclockwise'",
        'clockwise',
        'slImageCropperRotate',
        'Which way the picture turns.',
      ],
      [
        'axis',
        "'horizontal' | 'vertical'",
        'horizontal',
        'slImageCropperFlip',
        'Which way the picture is mirrored, as it is seen on the screen.',
      ],
      [
        'disabled',
        'boolean',
        'false',
        'slImageCropperRotate, slImageCropperFlip, slImageCropperReset',
        'Rests one control. All of them rest while the picture is not open.',
      ],
    ]),
    events,
    composition: apiRows([
      [
        'toBlob(options)',
        'Promise<Blob>',
        '—',
        'slImageCropper, injectImageCropper',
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
        'slImageCropper, injectImageCropper',
        'What the controls of the family call.',
      ],
      [
        'content',
        'slImageCropperStage, slImageCropperStraighten, slImageCropperControls, slImageCropperPreview',
        'the stage and the controls',
        'slImageCropper',
        'The parts in the order you write them, with content of your own between them.',
      ],
      [
        'content',
        'slImageCropperZoom, slImageCropperRotate, slImageCropperFlip, slImageCropperReset',
        'the turn, the mirror and the zoom',
        'slImageCropperControls',
        'The controls of the row.',
      ],
      [
        'injectImageCropper()',
        'ImageCropperState',
        '—',
        'a component inside slImageCropper',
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
        'provideImageCropperDefaults(…)',
        'Partial<ImageCropperDefaults>',
        '—',
        'the application',
        'grid, maxZoom, zoomStep and messages for every cropper under the injector.',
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
        id: 'image-cropper-angular-save',
        language: 'ts',
        label: 'From the crop to the server',
        source:
          "async function save(cropper: SlImageCropper) {\n  const file = await cropper.toBlob({ maxWidth: 512, type: 'image/jpeg' });\n  const body = new FormData();\n  body.append('photo', file, 'photo.jpg');\n  await fetch('/profile/photo', { body, method: 'POST' });\n}",
      }),
      defineSnippet({
        id: 'image-cropper-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="image-cropper" data-part="root" role="group" aria-label="Crop picture">\n  <div data-part="stage">\n    <img data-part="picture" alt="" />\n    <div data-part="viewport">\n      <div data-part="frame" role="slider" tabindex="0" aria-label="Crop position"></div>\n    </div>\n  </div>\n  <div data-part="controls">\n    <div data-part="zoom"></div>\n    <button data-part="rotate" aria-label="Rotate right"></button>\n  </div>\n</div>',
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
