import { Prose } from '@slotted/react/prose';
import { Stack } from '@slotted/react/stack';

const FLOWS = ['tight', 'normal', 'loose'] as const;

export default function ProseFlowExample() {
  return (
    <Stack gap={8}>
      {FLOWS.map((flow) => (
        <Prose key={flow} flow={flow}>
          <h3>{`Cycle counts, flow ${flow}`}</h3>
          <p>Counts run every night for the fastest-moving locations.</p>
          <ul>
            <li>Zone A is counted on Monday.</li>
            <li>Zone B is counted on Thursday.</li>
          </ul>
          <p>A variance above 2% opens a recount task.</p>
        </Prose>
      ))}
    </Stack>
  );
}
