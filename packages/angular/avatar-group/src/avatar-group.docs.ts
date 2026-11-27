import avatarGroupTokens from '@slotted/styles/avatar-group/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type { ApiRow } from '@slotted/storybook-workbench';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const ANGULAR_AVATAR_GROUP_TOKENS = avatarGroupTokens.map((name) => ({
  name,
  purpose: 'Theme-owned Avatar Group decision',
}));

export const ANGULAR_AVATAR_GROUP_DOCS = {
  avatarGroup: {
    api: apiRows([
      [
        'layout',
        "'stack' | 'spread'",
        'stack',
        'slAvatarGroup',
        'stack overlaps the members. spread lays them apart and wraps them onto further lines.',
      ],
      [
        'max',
        'number | false',
        '5',
        'slAvatarGroup',
        'The most avatars the group draws, the summary included. Above it, one fewer member is shown and the rest are summarized. false shows every member.',
      ],
      [
        'total',
        'number',
        '—',
        'slAvatarGroup',
        'The number of members the group stands for, when the page renders fewer than that. Defaults to the number of members written.',
      ],
      [
        'overflowLabel',
        'string',
        '—',
        'slAvatarGroup',
        'The accessible name of the summary. Defaults to the hidden members’ names, joined for the locale. A group given a larger total names none of them, so it takes the name from here.',
      ],
      [
        'size',
        "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
        'md',
        'slAvatarGroup',
        'Applies to every member and sets the length the overlap is measured against.',
      ],
      [
        'shape',
        "'circle' | 'square'",
        'circle',
        'slAvatarGroup',
        'Applies to every member. An avatar that states its own shape wins.',
      ],
      [
        'variant',
        "'soft' | 'solid'",
        '—',
        'slAvatarGroup',
        'Applies to every member. tone is not applied: each member keeps its own tone, derived from its name.',
      ],
      [
        'locale',
        'string',
        '—',
        'slAvatarGroup',
        'BCP 47 tag. Sets the digits of the summary and the joining of the hidden names.',
      ],
      [
        'slAvatarGroupItem',
        'directive',
        '—',
        'li',
        'One member. Hidden when it falls past the limit. The name of its avatar is what the summary is called.',
      ],
      [
        'aria-label',
        'string',
        '—',
        'slAvatarGroup',
        'The name of the list. Native, because the element already accepts it.',
      ],
      [
        'exportAs',
        "'slAvatarGroup'",
        '—',
        'slAvatarGroup',
        'Reaches the component instance from the template.',
      ],
    ]),
    accessibility: [
      'The WAI-ARIA Authoring Practices define no avatar-group pattern. slAvatarGroup is written on a ul and its members on li, so assistive technology announces a list of N and no role is added.',
      'There is no label input. The ul accepts aria-label and aria-labelledby, so a second way to name the list is not offered. Name the list for what it holds, such as “Reviewers” or “Attendees”.',
      'The accessible name of the summary is the hidden members’ names, read from the avatar inside each item and joined with Intl.ListFormat for the locale. The visible text is the count, such as “+3”.',
      'A member past the limit carries the hidden attribute, which removes it from the layout and from the accessibility tree. The group reads its name and puts it on the summary.',
      'A group given a total larger than the members it renders knows only the names it holds, so it names none of the hidden members. Supply overflowLabel in that case.',
      'The group has no keyboard model, because it is a list and not a composite widget. Members that are links or buttons are tab stops in document order.',
      'In a stack each member covers the trailing edge of the one before it. The member under the pointer or with keyboard focus is raised, so its focus ring is not hidden under the next avatar. A disabled member does not rise.',
      'The summary is not interactive. Opening the hidden members is a disclosure, which belongs to the popover and menu families.',
      'An empty group takes no space, so a row built from a filtered list leaves no gap.',
    ],
    snippets: [
      defineSnippet({
        id: 'avatar-group-angular-basic',
        language: 'angular',
        label: 'A list of avatars and a summary of the rest',
        source:
          '<ul slAvatarGroup aria-label="Reviewers">\n  @for (person of reviewers(); track person.id) {\n    <li slAvatarGroupItem>\n      <span slAvatar [name]="person.name" [src]="person.photograph"></span>\n    </li>\n  }\n</ul>',
      }),
      defineSnippet({
        id: 'avatar-group-angular-total',
        language: 'angular',
        label: 'Three of forty, from a paged request',
        source:
          '<ul\n  slAvatarGroup\n  aria-label="Attendees"\n  [total]="event().attendeeCount"\n  [overflowLabel]="event().attendeeCount - 3 + \' more attendees\'"\n>\n  @for (person of firstAttendees(); track person.id) {\n    <li slAvatarGroupItem>\n      <span slAvatar [name]="person.name" [src]="person.photograph"></span>\n    </li>\n  }\n</ul>',
      }),
      defineSnippet({
        id: 'avatar-group-angular-spread',
        language: 'angular',
        label: 'Laid apart instead of stacked',
        source:
          '<ul slAvatarGroup aria-label="Team" layout="spread" size="lg" [max]="false">\n  @for (person of team(); track person.id) {\n    <li slAvatarGroupItem>\n      <span slAvatar [name]="person.name" [src]="person.photograph"></span>\n    </li>\n  }\n</ul>',
      }),
      defineSnippet({
        id: 'avatar-group-angular-links',
        language: 'angular',
        label: 'Members that open a profile',
        source:
          '<ul slAvatarGroup aria-label="Assignees" size="sm">\n  @for (person of assignees(); track person.id) {\n    <li slAvatarGroupItem>\n      <a\n        slAvatar\n        [name]="person.name"\n        [src]="person.photograph"\n        [routerLink]="[\'/people\', person.id]"\n      ></a>\n    </li>\n  }\n</ul>',
      }),
      defineSnippet({
        id: 'avatar-group-angular-ring',
        language: 'angular',
        label: 'A group on a colored row, with a matching ring',
        source:
          '<ul\n  slAvatarGroup\n  aria-label="Reviewers"\n  style="--slotted-avatar-ring-color: var(--slotted-surface-sunken)"\n>\n  @for (person of reviewers(); track person.id) {\n    <li slAvatarGroupItem>\n      <span slAvatar [name]="person.name" [src]="person.photograph"></span>\n    </li>\n  }\n</ul>',
      }),
    ],
  },
} as const;
