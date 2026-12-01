import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

interface FrameworkSwitchProps {
  framework: 'react' | 'angular';
  /** Where each framework's version of this page lives; `null` when it does not exist yet. */
  frameworkHrefs: { react: string | null; angular: string | null };
  className: string;
}

/** The page's framework: choosing the other one opens its version of this page. */
export default function FrameworkSwitch({
  framework,
  frameworkHrefs,
  className,
}: FrameworkSwitchProps) {
  return (
    <SegmentedControl
      aria-label="Framework"
      size="sm"
      value={framework}
      className={className}
      onValueChange={(value) => {
        const href = value === 'react' || value === 'angular' ? frameworkHrefs[value] : null;
        if (href) window.location.assign(href);
      }}
    >
      <Segment value="react">React</Segment>
      <Segment value="angular" disabled={frameworkHrefs.angular === null}>
        Angular
      </Segment>
    </SegmentedControl>
  );
}
