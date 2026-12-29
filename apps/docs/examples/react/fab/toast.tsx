import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { createToaster, ToastRegion } from '@slotted/react/toast';

const toaster = createToaster();

const TASKS = [
  { title: 'Count the Reno shelf', note: 'Warehouse', due: 'Today' },
  { title: 'Call Meridian Packaging', note: 'Suppliers', due: 'Today' },
  { title: 'Approve March payroll', note: 'Finance', due: 'Friday' },
  { title: 'Photograph the spring line', note: 'Catalog', due: 'Monday' },
];

export default function FabToast() {
  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Tasks</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Tasks" fill="inset" inset variant="ruled">
          {TASKS.map((entry) => (
            <ListItem key={entry.title}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.title}</ListItemLabel>
                  <ListItemDescription>{entry.note}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.due}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton
          onClick={() =>
            toaster.show({ title: 'Task finished', description: 'It is in the archive.' })
          }
        >
          <FabIcon>
            <Icon>
              <Glyph name="check" />
            </Icon>
          </FabIcon>
          <FabLabel>Finish the first</FabLabel>
        </FabButton>
      </Fab>

      <ToastRegion attach="viewport" placement="bottom" toaster={toaster} />
    </div>
  );
}
