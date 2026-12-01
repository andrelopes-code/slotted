import { StatDelta } from '@slotted/react/stat-card';

const ROWS = [
  { label: 'Open orders', value: 1510, delta: 0.124, goodWhen: 'up' },
  { label: 'Average lead time', value: 4.6, delta: -0.073, goodWhen: 'down' },
  { label: 'Returns', value: 38, delta: 0, goodWhen: 'down' },
] as const;

export default function StatCardDelta() {
  return (
    <table>
      <tbody>
        {ROWS.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>{row.value}</td>
            <td>
              <StatDelta goodWhen={row.goodWhen} value={row.delta} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
