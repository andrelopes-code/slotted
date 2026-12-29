import { inject, Injectable, InjectionToken, type Signal } from '@angular/core';
import type { FamilyTranslator, FieldMessages } from '@slotted/core/i18n';
import { inheritDefaults } from '@slotted/core';

/** The type step the field sits at, matching the control it wraps. */
export type FieldSize = 'sm' | 'md' | 'lg';

/**
 * Where the label sits relative to the control. `side` reflows to `top` when
 * the field's own inline size falls below 320 pixels, so a field in a drawer
 * stacks while the same field in a page grid stays beside its control.
 */
export type FieldLabelPlacement = 'top' | 'side';

/**
 * The longest the control stands, as a cue to the length of its answer:
 * `short` for an integer of up to four digits, `medium` for an amount, a code
 * or a short word, `full` for free text, a name or a picker of records. The
 * control still shrinks below the bound in a narrower container.
 */
export type FieldWidth = 'short' | 'medium' | 'full';

/**
 * How necessity is said. `mark` draws the asterisk every surveyed
 * implementation draws on a required field; `optional` writes `(optional)` on
 * the fields a reader may skip and nothing on the others, which is what GOV.UK
 * and Carbon recommend for a form where most fields are required; `words`
 * writes `(required)` on a required field and `(optional)` on one that is not;
 * `none` says nothing, for a form where every field is required and the form
 * says so once.
 */
export type FieldNecessity = 'mark' | 'optional' | 'words' | 'none';

/** The identifiers a field derives from one base. */
export interface FieldIds {
  control: string;
  counter: string;
  description: string;
  error: string;
  help: string;
  indicator: string;
  label: string;
}

/**
 * The parts that join the control's `aria-describedby`, in the order the
 * contract reads them: what qualifies the field, the help behind the icon, the
 * description, the count, the error.
 */
export type FieldDescribedSlot = 'indicator' | 'help' | 'description' | 'counter' | 'error';

/** The order in which a screen reader hears the parts that describe a field. */
export const FIELD_DESCRIBED_ORDER: readonly FieldDescribedSlot[] = [
  'indicator',
  'help',
  'description',
  'counter',
  'error',
];

/**
 * How the help beside a label presents its hint. `auto` is the bottom sheet of
 * `slPopover presentation="auto"` on a phone (`SHEET_QUERY`), headed by the
 * field's label, and the toggletip anywhere else.
 */
export type FieldHelpPresentation = 'toggletip' | 'auto';

export interface FieldDefaults {
  disabled: boolean | undefined;
  /** How every `slFieldHelp` inside presents its hint, unless it states its own. */
  helpPresentation: FieldHelpPresentation;
  labelPlacement: FieldLabelPlacement;
  necessity: FieldNecessity;
  readOnly: boolean | undefined;
  size: FieldSize;
}

const FALLBACK: FieldDefaults = {
  disabled: undefined,
  helpPresentation: 'toggletip',
  labelPlacement: 'top',
  necessity: 'mark',
  readOnly: undefined,
  size: 'md',
};

/**
 * The injection token that holds the defaults of every field; set them with
 * `provideFieldDefaults`.
 */
export const FIELD_DEFAULTS = new InjectionToken<FieldDefaults>('slotted field defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application decides once what its fields look like, rather than repeating
 * the same inputs on every field in a form. Their words come from the language
 * in force (`provideSlotted`).
 * `SlFieldGroup` provides an overriding value for its own subtree, so a compact
 * section — or a disabled one — is one attribute rather than one per field.
 *
 * Among the surveyed implementations only Angular Material ships
 * application-wide defaults, and this is that idea taken to both bindings.
 *
 * `disabled` and `readOnly` are here and `invalid` and `required` are not. The
 * first two describe a context a whole section can be in; the second two are
 * facts about one value, and a token that set them would mark every field in an
 * application as required for a reason no field could name.
 */
export function provideFieldDefaults(defaults: Partial<FieldDefaults>) {
  return {
    provide: FIELD_DEFAULTS,
    useFactory: (): FieldDefaults =>
      inheritDefaults(
        inject(FIELD_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a field renders as here, before it states anything of its own. */
export function injectFieldDefaults(): FieldDefaults {
  return inject(FIELD_DEFAULTS);
}

/**
 * A component in the tree answering for the fields under it, which is what
 * `field-group` is. It exists as a class of its own so `@slotted/angular/field`
 * never has to know that `field-group` exists — the dependency runs one way,
 * from the group to the field.
 *
 * It is read rather than snapshotted, because Angular creates every directive
 * in a template before it binds any input: a group that handed its fields a
 * value in its constructor would hand them the value its inputs had before the
 * consumer's bindings ran, which is the default for all six.
 */
export abstract class SlFieldDefaultsSource {
  abstract fieldDefaults(): FieldDefaults;
}

/** The identifiers a field derives from its base, in one place. */
export function deriveFieldIds(base: string): FieldIds {
  return {
    control: `${base}-control`,
    counter: `${base}-counter`,
    description: `${base}-description`,
    error: `${base}-error`,
    help: `${base}-help`,
    indicator: `${base}-indicator`,
    label: `${base}-label`,
  };
}

/**
 * What the necessity mark says, and whether a reader hears it. The asterisk is
 * hidden, because `aria-required` on the control already carries the fact and a
 * form of twenty required fields does not need "asterisk" twenty times; the
 * words are not, because `(optional)` is information rather than decoration.
 * `null` when nothing is drawn. `slFieldGroupLegend` draws its mark with the
 * same answer.
 */
export function necessityMark(
  necessity: FieldNecessity,
  required: boolean,
  t: FamilyTranslator<FieldMessages>,
): { hidden: boolean; text: string } | null {
  switch (necessity) {
    case 'mark':
      return required ? { hidden: true, text: '*' } : null;
    case 'optional':
      return required ? null : { hidden: false, text: t('optional') };
    case 'words':
      return { hidden: false, text: t(required ? 'required' : 'optional') };
    case 'none':
      return null;
  }
}

/**
 * The field as the parts that live in a module `field.ts` imports see it — the
 * counter today. Provided by `SlField` as itself, so the counter reaches the
 * field's identifiers without importing it, which would be a cycle.
 */
export abstract class SlFieldContext {
  abstract ids(): FieldIds;
  abstract carry(part: keyof FieldIds, id: Signal<string | null>): void;
}

/**
 * The parts the field looks for without importing them. Each part provides
 * its marker as itself, and the field queries the marker; importing the part
 * classes into `field.ts` would be a cycle, since every one of them injects
 * `SlField`.
 */
export abstract class SlFieldHeaderSlot {}
/** How a field finds its help part; the family uses it, and an application has no use for it. */
export abstract class SlFieldHelpSlot {}
/**
 * How a field finds its required or optional mark; the family uses it, and an
 * application has no use for it.
 */
export abstract class SlFieldIndicatorSlot {}

/**
 * Application-scoped rather than module-scoped, for the reason `inline-message`
 * records: a module-level counter produces colliding sequences when two
 * applications render in one server process, and the server and the client
 * sequences must match for hydration.
 */
@Injectable({ providedIn: 'root' })
export class SlFieldIdFactory {
  private count = 0;

  next() {
    this.count += 1;
    return `slotted-field-${this.count}`;
  }
}
