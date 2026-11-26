import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

const SKU = /^SKU-\d{4}$/;

const validateSku = (text: string): boolean | string =>
  SKU.test(text) || 'Use the format SKU-0000.';

export default function TagsInputValidity() {
  return (
    <Stack gap={4}>
      <TagsInput
        aria-label="To"
        defaultValue={[
          'ana.pereira@northwind.example',
          'jhon.company',
          'wei.zhang@northwind.example',
        ]}
        type="email"
      />
      <TagsInput aria-label="SKUs" defaultValue={['SKU-1042', 'sku-9']} validate={validateSku} />
    </Stack>
  );
}
