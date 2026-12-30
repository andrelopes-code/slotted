import phoneFieldTokens from '@slotted/styles/phone-field/tokens.json';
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

const PHONE_FIELD_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-phone-field-divider-color': 'The hairline between the country and the number.',
  '--slotted-phone-field-flag-height': 'The height of a flag; its width follows at 3:2.',
};

export const REACT_PHONE_FIELD_TOKENS = (phoneFieldTokens as readonly string[]).map((name) => ({
  name,
  purpose: PHONE_FIELD_TOKEN_PURPOSES[name] ?? 'A theme decision PhoneField reads.',
}));

const imports: ReferenceImport = {
  source: "import { PhoneField } from '@slotted/react/phone-field';",
  peer: 'libphonenumber-js',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: true,
    purpose:
      'Holds the field. It carries data-ui="phone-field", data-country and the disabled, invalid and read-only marks.',
  },
  {
    part: 'country',
    element: 'span',
    required: true,
    purpose:
      'The flag and the calling code inside the country button, a Select trigger at the start of the frame.',
  },
  {
    part: 'flag',
    element: 'span',
    required: true,
    purpose:
      'The SVG passed in flags for the country, or its ISO code when none was passed. Hidden from assistive technology.',
  },
  {
    part: 'dial',
    element: 'span',
    required: true,
    purpose: 'The calling code, written left to right on every page.',
  },
  {
    part: 'option-name',
    element: 'span',
    required: true,
    purpose: 'A country name in the list. It gives up width before the code beside it.',
  },
  {
    part: 'option-dial',
    element: 'span',
    required: true,
    purpose: 'A calling code in the list, end-aligned on one vertical line with the others.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A Brazilian number driven by the controls below the canvas: size, variant, disabled, read-only and invalid.',
    snippet: defineSnippet({
      id: 'phone-field-react-playground',
      language: 'tsx',
      label: 'Playground',
      source: '<PhoneField aria-label="Phone" defaultValue="+5511987654321" flags={flags} />;',
    }),
  },
  {
    id: 'brazil',
    title: 'Brazil, mobile and landline',
    note: 'Eleven digits read as a mobile, ten as a landline; the value is E.164 as each digit lands.',
    snippet: defineSnippet({
      id: 'phone-field-react-brazil',
      language: 'tsx',
      label: 'Brazil, mobile and landline',
      source: '<PhoneField flags={flags} value={phone} onValueChange={setPhone} />;',
    }),
  },
  {
    id: 'united-states',
    title: 'United States',
    note: 'The area code in parentheses. Search the list by name or by calling code.',
    snippet: defineSnippet({
      id: 'phone-field-react-united-states',
      language: 'tsx',
      label: 'United States',
      source: '<PhoneField defaultCountry="US" defaultValue="+12015550123" flags={flags} />;',
    }),
  },
  {
    id: 'paste',
    title: 'A pasted international number',
    note: 'A paste that starts with + or 00 moves the field to its country, and a screen reader hears the change.',
    snippet: defineSnippet({
      id: 'phone-field-react-paste',
      language: 'tsx',
      label: 'A pasted international number',
      source:
        '<PhoneField\n  country={country}\n  flags={flags}\n  value={phone}\n  onCountryChange={setCountry}\n  onValueChange={setPhone}\n/>;',
    }),
  },
  {
    id: 'validity',
    title: 'Possible versus valid',
    note: 'phoneValidity tells a number of the right length apart from one the numbering plan assigns.',
    snippet: defineSnippet({
      id: 'phone-field-react-validity',
      language: 'tsx',
      label: 'Possible versus valid',
      source:
        "const validity = phoneValidity(phone);\n<Field invalid={validity === 'possible' || validity === 'invalid'}>\n  <PhoneField flags={flags} value={phone} onValueChange={setPhone} />\n</Field>;",
    }),
  },
  {
    id: 'preferred',
    title: 'Preferred countries first',
    note: 'The countries a product serves open the list under their own heading.',
    snippet: defineSnippet({
      id: 'phone-field-react-preferred',
      language: 'tsx',
      label: 'Preferred countries first',
      source: "<PhoneField flags={flags} preferredCountries={['BR', 'PT', 'AO', 'MZ']} />;",
    }),
  },
  {
    id: 'flags',
    title: 'Without flags',
    note: 'With no flags passed in, the ISO code stands in the flag’s place, in a box of one width.',
    snippet: defineSnippet({
      id: 'phone-field-react-flags',
      language: 'tsx',
      label: 'Without flags',
      source: "<PhoneField countries={['DE', 'AT', 'CH']} defaultCountry=\"DE\" />;",
    }),
  },
  {
    id: 'sizes',
    title: 'Sizes',
    note: 'The flag grows with the code; flag, code and number keep one line at every size.',
    snippet: defineSnippet({
      id: 'phone-field-react-sizes',
      language: 'tsx',
      label: 'Sizes',
      source: '<PhoneField aria-label="Phone" flags={flags} size="lg" />;',
    }),
  },
  {
    id: 'states',
    title: 'Invalid, read-only and disabled',
    note: 'Read-only keeps the number readable and the list closed; disabled takes both controls out of the tab order.',
    snippet: defineSnippet({
      id: 'phone-field-react-states',
      language: 'tsx',
      label: 'Invalid, read-only and disabled',
      source:
        '<Field readOnly>\n  <FieldLabel>Account owner</FieldLabel>\n  <PhoneField defaultValue="+5511987654321" flags={flags} />\n</Field>;',
    }),
  },
  {
    id: 'rtl',
    title: 'Right to left',
    note: 'The country stands at the start of the frame; the number is written left to right, aligned to it.',
    snippet: defineSnippet({
      id: 'phone-field-react-rtl',
      language: 'tsx',
      label: 'Right to left',
      source:
        '<div dir="rtl">\n  <PhoneField defaultValue="+20223456789" flags={flags} locale="ar-EG" />\n</div>;',
    }),
  },
];

export const REACT_PHONE_FIELD_DOCS = {
  phoneField: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      ['value', 'string', '—', 'PhoneField', 'The number in E.164, owned by the consumer.'],
      [
        'defaultValue',
        'string',
        '—',
        'PhoneField',
        'The number an uncontrolled field starts from. Its calling code sets the starting country.',
      ],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'PhoneField',
        'Called with the number in E.164 as it is typed, pasted, or rewritten under a new country.',
      ],
      ['country', 'string', '—', 'PhoneField', 'The country in force, ISO 3166-1 alpha-2.'],
      [
        'defaultCountry',
        'string',
        'region of the locale',
        'PhoneField',
        'The country an uncontrolled field starts in, else US.',
      ],
      [
        'onCountryChange',
        '(country, request) => void',
        '—',
        'PhoneField',
        'Called when the reader picks a country, or a pasted number moves the field to its own.',
      ],
      [
        'countries',
        'readonly string[]',
        'every country',
        'PhoneField',
        'The countries the list offers, by ISO code.',
      ],
      [
        'preferredCountries',
        'readonly string[]',
        '[]',
        'PhoneField',
        'Countries put first, under their own heading, in the order given.',
      ],
      [
        'flags',
        'Record<string, string>',
        '—',
        'PhoneField',
        'An SVG string per ISO code, inserted as markup: it comes from the product’s own bundle, never from a person. The ISO code stands in for a missing flag.',
      ],
      [
        'locale',
        'string',
        'language in force',
        'PhoneField',
        'The language country names are written and searched in.',
      ],
      ['size', "'sm' | 'md' | 'lg'", 'md', 'PhoneField', 'The control height and type step.'],
      [
        'variant',
        "'outline' | 'subtle' | 'plain'",
        'outline',
        'PhoneField',
        'The frame, as on TextField.',
      ],
      ['disabled', 'boolean', 'false', 'PhoneField', 'Disables the number and the country.'],
      [
        'readOnly',
        'boolean',
        'false',
        'PhoneField',
        'Keeps the number readable and the list closed.',
      ],
      ['invalid', 'boolean', 'false', 'PhoneField', 'Marks the frame invalid.'],
      ['required', 'boolean', 'false', 'PhoneField', 'Marks the number required.'],
      [
        'messages',
        'Partial<PhoneFieldMessages>',
        '—',
        'PhoneField',
        'Words laid over the catalog: the country button, the headings, the search and the announcement.',
      ],
    ]),
    composition: apiRows([
      [
        'phoneValidity',
        '(value, country?) => PhoneValidity',
        '—',
        '@slotted/core/phone',
        'Reads a number as empty, incomplete, possible, valid or invalid.',
      ],
      [
        'Field',
        'FieldProps',
        '—',
        'PhoneField',
        'Names the number with its label, description and error.',
      ],
      ['ref', 'Ref<HTMLInputElement>', '—', 'PhoneField', 'Reaches the number’s input.'],
    ]),
    accessibility: [
      'The number is a text input with type tel, inputmode tel and autocomplete tel-national, named by the field’s label.',
      'The country button names itself by the country it holds, as "Country, Brazil +55"; the field’s label names the number only.',
      'The list is Select’s: a search that reads names and calling codes, arrows, Home, End, typeahead and Escape.',
      'A pasted number that moves the field to another country is announced politely.',
      'Flags are hidden from assistive technology; the country name carries the meaning.',
      'The number is written left to right on a right-to-left page, so its digits never reorder.',
    ],
    snippets: [
      defineSnippet({
        id: 'phone-field-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="phone-field" data-part="root" data-country="BR">\n  <div data-ui="text-field" data-part="root">\n    <span data-part="start">\n      <div data-ui="select" data-variant="plain">\n        <button role="combobox" aria-label="Country, Brazil +55">\n          <span data-part="value">\n            <span data-part="country">\n              <span data-part="flag" aria-hidden="true" />\n              <span data-part="dial">+55</span>\n            </span>\n          </span>\n        </button>\n      </div>\n    </span>\n    <input data-part="input" type="tel" dir="ltr" />\n  </div>\n</div>;',
      }),
      defineSnippet({
        id: 'phone-field-theming',
        language: 'css',
        label: 'Retuning PhoneField for an application',
        source: "[data-ui='phone-field'] {\n  --slotted-phone-field-flag-height: 1cap;\n}",
      }),
    ],
  },
} as const;
