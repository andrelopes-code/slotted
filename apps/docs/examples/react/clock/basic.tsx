import { Clock } from '@slotted/react/clock';
import { plainTime } from '@slotted/core/date';

export default function ClockBasic() {
  return <Clock aria-label="Pickup time" defaultValue={plainTime(14, 30)} />;
}
