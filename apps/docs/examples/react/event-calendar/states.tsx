import { useState } from 'react';
import { Alert, AlertActions, AlertContent, AlertDescription } from '@slotted/react/alert';
import { Button } from '@slotted/react/button';
import { EventCalendar } from '@slotted/react/event-calendar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

export default function EventCalendarStatesExample() {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <Stack gap={3}>
      <Inline gap={4}>
        <Switch checked={loading} onCheckedChange={setLoading}>
          Loading
        </Switch>
        <Switch checked={failed} onCheckedChange={setFailed}>
          Failed
        </Switch>
      </Inline>
      <EventCalendar
        defaultDate={DATE}
        defaultView="list"
        empty={<Button size="sm">New event</Button>}
        error={
          failed ? (
            <Alert tone="danger">
              <AlertContent>
                <AlertDescription>The events for this week could not be loaded.</AlertDescription>
              </AlertContent>
              <AlertActions>
                <Button onClick={() => setFailed(false)} size="sm">
                  Retry
                </Button>
              </AlertActions>
            </Alert>
          ) : null
        }
        events={[]}
        loading={loading}
        loadingDelay={0}
        loadingMinDuration={0}
        now={NOW}
        timeZone={ZONE}
      />
    </Stack>
  );
}
