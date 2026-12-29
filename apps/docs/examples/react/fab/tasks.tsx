import { useState } from 'react';

import { Badge } from '@slotted/react/badge';
import type { BadgeTone } from '@slotted/react/badge';
import { Button } from '@slotted/react/button';
import { Checkbox } from '@slotted/react/checkbox';
import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemStart,
} from '@slotted/react/list-item';
import { Page } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import { createToaster, ToastRegion } from '@slotted/react/toast';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

interface Task {
  readonly id: number;
  readonly title: string;
  readonly due: string;
  readonly team: string;
  readonly tone: BadgeTone;
}

const toaster = createToaster();

const KINDS: { label: string; glyph: GlyphName }[] = [
  { label: 'Scan', glyph: 'file-image' },
  { label: 'Voice note', glyph: 'mic' },
  { label: 'Reminder', glyph: 'bell' },
  { label: 'Task', glyph: 'circle-check' },
];

const SECTIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'tasks', label: 'Tasks', glyph: 'circle-check' },
  { value: 'calendar', label: 'Calendar', glyph: 'calendar' },
  { value: 'inbox', label: 'Inbox', glyph: 'inbox' },
];

const TASKS: Task[] = [
  { id: 1, title: 'Count the Reno shelf', due: 'Today, 10:00', team: 'Urgent', tone: 'danger' },
  { id: 2, title: 'Call Meridian', due: 'Today, 14:30', team: 'Suppliers', tone: 'accent' },
  { id: 3, title: 'Approve payroll', due: 'Today, 16:00', team: 'Finance', tone: 'success' },
  { id: 4, title: 'Print the labels', due: 'Tomorrow', team: 'Dispatch', tone: 'warning' },
  { id: 5, title: 'Photograph the line', due: 'Tomorrow, 9:00', team: 'Catalog', tone: 'accent' },
  { id: 6, title: 'Renew the domain', due: 'Thu, Dec 3', team: 'Urgent', tone: 'danger' },
  { id: 7, title: 'Pay Atlas Freight', due: 'Fri, Dec 4', team: 'Finance', tone: 'success' },
  { id: 8, title: 'Plan the winter shift', due: 'Mon, Dec 7', team: 'Dispatch', tone: 'warning' },
  { id: 9, title: 'Write to Ember Goods', due: 'Tue, Dec 8', team: 'Suppliers', tone: 'accent' },
  { id: 10, title: 'Check the scales', due: 'Wed, Dec 9', team: 'Dispatch', tone: 'warning' },
  { id: 11, title: 'Close the quarter', due: 'Thu, Dec 10', team: 'Finance', tone: 'success' },
  { id: 12, title: 'Review the returns', due: 'Fri, Dec 11', team: 'Catalog', tone: 'accent' },
];

/* The last task ends clear of the button. */
const LIST_ROOM = { paddingBlock: 'var(--slotted-space-5) var(--slotted-fab-clearance)' };

export default function FabTasks() {
  const [tasks, setTasks] = useState(TASKS);
  const [done, setDone] = useState<number[]>([]);
  const [section, setSection] = useState('tasks');

  function handleCheck(id: number, checked: boolean) {
    setDone((current) => (checked ? [...current, id] : current.filter((entry) => entry !== id)));
  }

  function handleCreate(label: string) {
    const task: Task = {
      id: Date.now(),
      title: `New ${label.toLowerCase()}`,
      due: 'Today',
      team: 'Draft',
      tone: 'secondary',
    };
    setTasks((current) => [task, ...current]);

    const toast = toaster.show({
      title: `${label} created`,
      actions: (
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setTasks((current) => current.filter(({ id }) => id !== task.id));
            toaster.dismiss(toast);
          }}
        >
          Undo
        </Button>
      ),
    });
  }

  return (
    <>
      <Page landmark="none">
        <PageHeader size="lg" variant="plain">
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>My tasks</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>

        <Container style={LIST_ROOM}>
          <List aria-label="Tasks" variant="separated">
            {tasks.map(({ id, title, due, team, tone }) => (
              <ListItem key={id}>
                <ListItemContent>
                  <ListItemStart>
                    <Checkbox
                      checked={done.includes(id)}
                      onCheckedChange={(checked) => handleCheck(id, checked)}
                    >
                      <VisuallyHidden>Finish {title}</VisuallyHidden>
                    </Checkbox>
                  </ListItemStart>
                  <ListItemBody>
                    <ListItemLabel>{title}</ListItemLabel>
                    <ListItemDescription>{due}</ListItemDescription>
                  </ListItemBody>
                  <ListItemEnd>
                    <Badge tone={tone} variant="soft">
                      {team}
                    </Badge>
                  </ListItemEnd>
                </ListItemContent>
              </ListItem>
            ))}
          </List>
        </Container>
      </Page>

      <TabBar
        aria-label="Northwind"
        value={section}
        onValueChange={(next) => setSection(next ?? '')}
      >
        {SECTIONS.map(({ value, label, glyph }) => (
          <TabBarItem href={`#${value}`} key={value} value={value}>
            <TabBarIcon>
              <Icon>
                <Glyph name={glyph} />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>{label}</TabBarLabel>
          </TabBarItem>
        ))}
      </TabBar>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>New task</FabLabel>
        </FabButton>

        <FabActions scrim>
          {KINDS.map(({ label, glyph }) => (
            <FabAction key={label} onClick={() => handleCreate(label)}>
              <FabIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabAction>
          ))}
        </FabActions>
      </Fab>

      <ToastRegion attach="viewport" placement="bottom" toaster={toaster} />
    </>
  );
}
