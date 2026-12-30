import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DOCUMENT,
  forwardRef,
  inject,
  input,
  output,
  ViewEncapsulation,
} from '@angular/core';
import type { OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import type { ControlValueAccessor } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import type { SafeHtml } from '@angular/platform-browser';
import { phoneFieldMessages } from '@slotted/core/i18n';
import type { PartialMessages, PhoneFieldMessages } from '@slotted/core/i18n';
import { phoneCountries, phoneMask, splitPreferred } from '@slotted/core/phone';
import type { CountryCode } from '@slotted/core/phone';
import type { ChangeRequest } from '@slotted/core/state';

import { SlField } from '@slotted/angular/field';
import { injectForwarded, SlWrittenAttributes } from '@slotted/angular/host';
import { injectLocale, injectMessages } from '@slotted/angular/i18n';
import {
  SlSelect,
  SlSelectGroup,
  SlSelectItem,
  SlSelectSeparator,
  SlSelectValue,
} from '@slotted/angular/select';
import type { SelectSelection } from '@slotted/angular/select';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';
import type { TextFieldSize, TextFieldVariant } from '@slotted/angular/text-field';

import { SlPhoneFieldCountry } from './phone-field-country';
import { createPhoneNumberState } from './phone-number-state';

const flag = (value: boolean | string | undefined) =>
  value === undefined ? undefined : value === '' || value === true || value === 'true';

/**
 * A phone number and its country, held in E.164.
 *
 * The frame, the mask and the input are `slTextField`'s and the country list
 * is `sl-select`'s, so the field sizes, reads and searches as those two do.
 * The national number is formatted by the country's numbering plan as it is
 * typed, and a pasted `+55 …` or `0044 …` moves the field to its country.
 */
@Component({
  selector: 'sl-phone-field',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../styles/src/phone-field/phone-field.css',
  imports: [
    NgTemplateOutlet,
    SlPhoneFieldCountry,
    SlSelect,
    SlSelectGroup,
    SlSelectItem,
    SlSelectSeparator,
    SlSelectValue,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
  ],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => SlPhoneField), multi: true },
  ],
  hostDirectives: [SlWrittenAttributes],
  host: {
    'data-ui': 'phone-field',
    'data-ui-phone-field': '',
    'data-part': 'root',
    'data-part-root': '',
    '[attr.data-country]': 'phone.country()',
    '[attr.data-disabled]': "resolvedDisabled() ? '' : null",
    '[attr.data-invalid]': "resolvedInvalid() ? '' : null",
    '[attr.data-readonly]': "resolvedReadOnly() ? '' : null",
  },
  templateUrl: './phone-field.html',
})
export class SlPhoneField implements ControlValueAccessor, OnInit {
  /** The number in E.164; present means the consumer owns it. Empty for no number. */
  readonly value = input<string | undefined>(undefined);
  /** The number the field starts from, in E.164. Its calling code also sets the country. */
  readonly defaultValue = input<string | undefined>(undefined);
  /** The country in force, ISO 3166-1 alpha-2; present means the consumer owns it. */
  readonly country = input<CountryCode | undefined>(undefined);
  /** The country the field starts in. Defaults to the region of the locale, else US. */
  readonly defaultCountry = input<CountryCode | undefined>(undefined);
  /** The countries the list offers, by ISO code. Every country when unset. */
  readonly countries = input<readonly string[] | undefined>(undefined);
  /** Countries put first in the list, under their own heading, in the order given. */
  readonly preferredCountries = input<readonly string[]>([]);
  /** An SVG string per ISO code, inserted as markup; the ISO code stands in without one. */
  readonly flags = input<Readonly<Partial<Record<string, string>>> | undefined>(undefined);
  /** The language country names are written and searched in. The language in force when unset. */
  readonly locale = input<string | undefined>(undefined);
  readonly messages = input<PartialMessages<PhoneFieldMessages> | undefined>(undefined);
  readonly size = input<TextFieldSize | undefined>(undefined);
  readonly variant = input<TextFieldVariant | undefined>(undefined);
  readonly disabled = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: flag,
  });
  readonly readOnly = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: flag,
  });
  readonly invalid = input<boolean | undefined, boolean | string | undefined>(undefined, {
    transform: flag,
  });
  /** Names the number when no field label does. */
  readonly ariaLabel = injectForwarded('aria-label');
  /** The ids of what names the control on the page, forwarded to the control inside. */
  readonly ariaLabelledBy = injectForwarded('aria-labelledby');
  readonly name = input<string | undefined>(undefined);
  readonly placeholder = input<string | undefined>(undefined);

  readonly valueChange = output<string>();
  /** Asked before the value moves, with the reason and the event. Can be cancelled. */
  readonly valueChangeRequest = output<ChangeRequest<string>>();
  readonly countryChange = output<CountryCode>();
  /** Asked when the reader picks a country, or a pasted number moves the field to its own. */
  readonly countryChangeRequest = output<ChangeRequest<CountryCode>>();

  private readonly field = inject(SlField, { optional: true });
  private readonly document = inject(DOCUMENT);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly inForceLocale = injectLocale();
  private readonly svgs = new Map<string, SafeHtml>();
  private onChangeFn: (value: string) => void = () => undefined;
  private onTouchedFn: () => void = () => undefined;

  protected readonly t = injectMessages(phoneFieldMessages, this.messages);
  protected readonly resolvedLocale = computed(() => this.locale() ?? this.inForceLocale());
  protected readonly phone = createPhoneNumberState({
    country: this.country,
    value: this.value,
    locale: this.resolvedLocale,
    detected: (name, dial) => this.t('countryDetected', { dial, name }),
    emitValue: (request) => this.valueChangeRequest.emit(request),
    valueChanged: (value) => {
      this.valueChange.emit(value);
      this.onChangeFn(value);
    },
    emitCountry: (request) => this.countryChangeRequest.emit(request),
    countryChanged: (value) => this.countryChange.emit(value),
  });

  protected readonly resolvedDisabled = computed(
    () => this.disabled() ?? this.field?.resolvedDisabled(),
  );
  protected readonly resolvedReadOnly = computed(
    () => this.readOnly() ?? this.field?.resolvedReadOnly(),
  );
  protected readonly resolvedInvalid = computed(() => this.invalid() ?? this.field?.invalid());
  protected readonly resolvedSize = computed(() => this.size() ?? this.field?.resolvedSize());

  protected readonly all = computed(() => phoneCountries(this.resolvedLocale(), this.countries()));
  protected readonly groups = computed(() => splitPreferred(this.all(), this.preferredCountries()));
  protected readonly current = computed(() =>
    this.all().find((candidate) => candidate.code === this.phone.country()),
  );
  protected readonly mask = computed(() => phoneMask(this.phone.country()));
  protected readonly countryLabel = computed(() =>
    this.t('country', {
      dial: this.current()?.dial ?? '',
      name: this.current()?.name ?? this.phone.country(),
    }),
  );
  protected readonly selectMessages = computed(() => ({
    search: this.t('search'),
    searchPlaceholder: this.t('search'),
  }));

  /** Inputs are bound after construction, so the starting state is read here. */
  ngOnInit() {
    this.phone.start(this.defaultValue(), this.defaultCountry());
  }

  writeValue(value: string | null | undefined) {
    this.phone.write(value ?? '');
  }

  registerOnChange(fn: (value: string) => void) {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouchedFn = fn;
  }

  /** The strings come from the product's own bundle, as the flags input says. */
  protected svgOf(code: string): SafeHtml | undefined {
    const svg = this.flags()?.[code];
    if (svg === undefined) return undefined;

    let safe = this.svgs.get(svg);
    if (safe === undefined) {
      safe = this.sanitizer.bypassSecurityTrustHtml(svg);
      this.svgs.set(svg, safe);
    }

    return safe;
  }

  protected onCountry(request: ChangeRequest<SelectSelection>) {
    if (typeof request.value === 'string') {
      this.phone.chooseCountry(request.value as CountryCode, request.reason, request.source);
    }
  }

  protected onType(request: ChangeRequest<string>) {
    this.phone.typeNational(request.value, request.reason, request.source);
  }

  protected onPaste(event: ClipboardEvent) {
    const text = event.clipboardData?.getData('text') ?? '';
    if (this.phone.paste(text, event, this.document)) event.preventDefault();
  }

  protected onBlur() {
    this.onTouchedFn();
  }
}
