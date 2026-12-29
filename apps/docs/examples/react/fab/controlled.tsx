import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function FabControlled() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('nothing yet');

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Warehouse</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <Stack gap={4} style={{ alignItems: 'flex-start', paddingBlock: 'var(--slotted-space-6)' }}>
          <Text>
            {open ? 'The actions are open.' : 'The actions are closed.'} Last change: {reason}.
          </Text>
          <Button variant="outline" onClick={() => setOpen(true)}>
            Receive stock
          </Button>
        </Stack>
      </Container>

      <Fab
        open={open}
        openOnHover
        onOpenChange={(next, request) => {
          setOpen(next);
          setReason(request.reason);
        }}
      >
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>Receive</FabLabel>
        </FabButton>

        <FabActions>
          <FabAction>
            <FabIcon>
              <Icon>
                <Glyph name="search" />
              </Icon>
            </FabIcon>
            <FabLabel>Scan a code</FabLabel>
          </FabAction>
          <FabAction disabled>
            <FabIcon>
              <Icon>
                <Glyph name="file-text" />
              </Icon>
            </FabIcon>
            <FabLabel>From an invoice</FabLabel>
          </FabAction>
        </FabActions>
      </Fab>
    </div>
  );
}
