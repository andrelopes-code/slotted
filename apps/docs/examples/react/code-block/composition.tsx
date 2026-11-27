import { Button } from '@slotted/react/button';
import { CodeBlock, CodeBlockDefaultsProvider } from '@slotted/react/code-block';
import { Tab, TabList, TabPanel, Tabs } from '@slotted/react/tabs';

const TS = `export async function adjustStock(sku: string, quantity: number) {
  const response = await fetch('/v1/stock-adjustments', {
    method: 'POST',
    body: JSON.stringify({ sku, quantity }),
  });

  return response.json();
}`;

const SH = `curl --request POST \\
  --data '{"sku":"OAK-90","quantity":120}' \\
  https://api.northwind.example/v1/stock-adjustments`;

export default function CodeBlockComposition() {
  return (
    <CodeBlockDefaultsProvider lineNumbers>
      <Tabs defaultValue="ts">
        <TabList aria-label="Stock adjustment client">
          <Tab value="ts">TypeScript</Tab>
          <Tab value="sh">Shell</Tab>
        </TabList>
        <TabPanel value="ts">
          <CodeBlock
            actions={
              <Button size="sm" type="button" variant="ghost">
                Open in editor
              </Button>
            }
            code={TS}
            language="ts"
            title="adjust-stock.ts"
          />
        </TabPanel>
        <TabPanel value="sh">
          <CodeBlock code={SH} language="sh" title="adjust-stock.sh" />
        </TabPanel>
      </Tabs>
    </CodeBlockDefaultsProvider>
  );
}
