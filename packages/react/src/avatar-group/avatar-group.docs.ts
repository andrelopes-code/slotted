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

export const REACT_AVATAR_GROUP_TOKENS = avatarGroupTokens.map((name) => ({
  name,
  purpose: 'Theme-owned Avatar Group decision',
}));

export const REACT_AVATAR_GROUP_DOCS = {
  avatarGroup: {
    api: apiRows([
      [
        'layout',
        "'stack' | 'spread'",
        'stack',
        'AvatarGroup',
        'stack overlaps the members. spread lays them apart and wraps them onto further lines.',
      ],
      [
        'max',
        'number | false',
        '5',
        'AvatarGroup',
        'The most avatars the group draws, the summary included. Above it, one fewer member is shown and the rest are summarized. false shows every member.',
      ],
      [
        'total',
        'number',
        '—',
        'AvatarGroup',
        'The number of members the group stands for, when the page renders fewer than that. Defaults to the number of members written.',
      ],
      [
        'overflowLabel',
        'string',
        '—',
        'AvatarGroup',
        'The accessible name of the summary. Defaults to the hidden members’ names, joined for the locale. A group given a larger total names none of them, so it takes the name from here.',
      ],
      [
        'size',
        "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
        'md',
        'AvatarGroup',
        'Applies to every member and sets the length the overlap is measured against.',
      ],
      [
        'shape',
        "'circle' | 'square'",
        'circle',
        'AvatarGroup',
        'Applies to every member. An avatar that states its own shape wins.',
      ],
      [
        'variant',
        "'soft' | 'solid'",
        '—',
        'AvatarGroup',
        'Applies to every member. tone is not applied: each member keeps its own tone, derived from its name.',
      ],
      [
        'locale',
        'string',
        '—',
        'AvatarGroup',
        'BCP 47 tag. Sets the digits of the summary and the joining of the hidden names.',
      ],
      [
        'render',
        '(props) => ReactNode',
        '—',
        'AvatarGroup',
        'Renders the list into another element, such as an ol for a ranked row.',
      ],
      [
        'ref',
        'Ref<HTMLUListElement>',
        '—',
        'AvatarGroup',
        'Reaches the native ul. The props type extends the ul’s own props.',
      ],
      [
        'aria-label',
        'string',
        '—',
        'AvatarGroup',
        'The name of the list. Native, because the element already accepts it.',
      ],
    ]),
    accessibility: [
      'The WAI-ARIA Authoring Practices define no avatar-group pattern. The group is a ul and its members are li, so assistive technology announces a list of N and no role is added.',
      'There is no label prop. The ul accepts aria-label and aria-labelledby, so a second way to name the list is not offered. Name the list for what it holds, such as “Reviewers” or “Attendees”.',
      'The accessible name of the summary is the hidden members’ names, joined with Intl.ListFormat for the locale. The visible text is the count, such as “+3”.',
      'A group given a total larger than the members it renders knows only the names it holds, so it names none of the hidden members. Supply overflowLabel in that case.',
      'The group has no keyboard model, because it is a list and not a composite widget. Members that are links or buttons are tab stops in document order.',
      'In a stack each member covers the trailing edge of the one before it. The member under the pointer or with keyboard focus is raised, so its focus ring is not hidden under the next avatar. A disabled member does not rise.',
      'The summary is not interactive. Opening the hidden members is a disclosure, which belongs to the popover and menu families.',
      'An empty group takes no space, so a row built from a filtered list leaves no gap.',
    ],
    snippets: [
      defineSnippet({
        id: 'avatar-group-react-basic',
        language: 'tsx',
        label: 'A list of avatars and a summary of the rest',
        source:
          '<AvatarGroup aria-label="Reviewers">\n  {reviewers.map((person) => (\n    <Avatar key={person.id} name={person.name} src={person.photograph} />\n  ))}\n</AvatarGroup>;',
      }),
      defineSnippet({
        id: 'avatar-group-react-total',
        language: 'tsx',
        label: 'Three of forty, from a paged request',
        source:
          '<AvatarGroup\n  aria-label="Attendees"\n  overflowLabel={`${event.attendeeCount - 3} more attendees`}\n  total={event.attendeeCount}\n>\n  {event.firstAttendees.map((person) => (\n    <Avatar key={person.id} name={person.name} src={person.photograph} />\n  ))}\n</AvatarGroup>;',
      }),
      defineSnippet({
        id: 'avatar-group-react-spread',
        language: 'tsx',
        label: 'Laid apart instead of stacked',
        source:
          '<AvatarGroup aria-label="Team" layout="spread" max={false} size="lg">\n  {team.map((person) => (\n    <Avatar key={person.id} name={person.name} src={person.photograph} />\n  ))}\n</AvatarGroup>;',
      }),
      defineSnippet({
        id: 'avatar-group-react-links',
        language: 'tsx',
        label: 'Members that open a profile',
        source:
          '<AvatarGroup aria-label="Assignees" size="sm">\n  {assignees.map((person) => (\n    <Avatar\n      key={person.id}\n      name={person.name}\n      render={(props) => <a {...props} href={`/people/${person.id}`} />}\n      src={person.photograph}\n    />\n  ))}\n</AvatarGroup>;',
      }),
      defineSnippet({
        id: 'avatar-group-react-ring',
        language: 'tsx',
        label: 'A group on a colored row, with a matching ring',
        source:
          "<div style={{ background: 'var(--slotted-surface-sunken)' }}>\n  <AvatarGroup\n    aria-label=\"Reviewers\"\n    style={{ '--slotted-avatar-ring-color': 'var(--slotted-surface-sunken)' }}\n  >\n    {reviewers.map((person) => (\n      <Avatar key={person.id} name={person.name} src={person.photograph} />\n    ))}\n  </AvatarGroup>\n</div>;",
      }),
    ],
  },
} as const;
