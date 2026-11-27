import { Stack } from '@slotted/react/stack';
import { StatusIndicator, StatusIndicatorDefaultsProvider } from '@slotted/react/status-indicator';

export default function StatusIndicatorDefaults() {
  return (
    <StatusIndicatorDefaultsProvider live="polite" mark="icon" size="sm">
      <Stack gap={3}>
        <StatusIndicator status="success">Warehouse scanners online</StatusIndicator>
        <StatusIndicator status="warning">Two dock doors unassigned</StatusIndicator>
        <StatusIndicator mark="dot" size="lg" status="danger">
          Cold room above 8 &deg;C
        </StatusIndicator>
      </Stack>
    </StatusIndicatorDefaultsProvider>
  );
}
