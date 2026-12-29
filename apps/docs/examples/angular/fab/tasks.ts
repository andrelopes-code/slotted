import { Component, inject, signal } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import type { BadgeTone } from '@slotted/angular/badge';
import { SlButton } from '@slotted/angular/button';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlContainer } from '@slotted/angular/container';
import {
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemStart,
} from '@slotted/angular/list-item';
import { SlPage } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import { SlToastRegion, SlToastService } from '@slotted/angular/toast';
import type { ToastInput } from '@slotted/angular/toast';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

interface Task {
  readonly id: number;
  readonly title: string;
  readonly due: string;
  readonly team: string;
  readonly tone: BadgeTone;
}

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

@Component({
  selector: 'app-fab-tasks',
  imports: [
    SlBadge,
    SlButton,
    SlCheckbox,
    SlContainer,
    SlFab,
    SlFabAction,
    SlFabActions,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemStart,
    SlPage,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlToastRegion,
    SlVisuallyHidden,
  ],
  /* A queue for this example. The root service serves the whole application. */
  providers: [SlToastService],
  template: `
    <div slPage landmark="none">
      <header slPageHeader size="lg" variant="plain">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>My tasks</h1>
            </div>
          </div>
        </div>
      </header>

      <!-- The last task ends clear of the button. -->
      <div slContainer style="padding-block: var(--slotted-space-5) var(--slotted-fab-clearance)">
        <ul slList aria-label="Tasks" variant="separated">
          @for (task of tasks(); track task.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemStart>
                  <span
                    slCheckbox
                    [checked]="done().includes(task.id)"
                    (checkedChange)="check(task.id, $event.value)"
                  >
                    <span slVisuallyHidden>Finish {{ task.title }}</span>
                  </span>
                </div>
                <div slListItemBody>
                  <span slListItemLabel>{{ task.title }}</span>
                  <span slListItemDescription>{{ task.due }}</span>
                </div>
                <div slListItemEnd>
                  <span slBadge variant="soft" [tone]="task.tone">{{ task.team }}</span>
                </div>
              </div>
            </li>
          }
        </ul>
      </div>
    </div>

    <nav slTabBar aria-label="Northwind" [(value)]="section">
      <ul slTabBarList>
        @for (item of sections; track item.value) {
          <li slTabBarItem [value]="item.value">
            <a slTabBarLink [href]="'#' + item.value">
              <span slTabBarIcon>
                <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
              </span>
              <span slTabBarLabel>{{ item.label }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>

    <div slFab>
      <button slFabButton>
        <span slFabIcon>
          <span slIcon><svg slGlyph name="plus"></svg></span>
        </span>
        <span slFabLabel>New task</span>
      </button>

      <div slFabActions scrim>
        @for (kind of kinds; track kind.label) {
          <button slFabAction (click)="create(kind.label, undo)">
            <span slFabIcon>
              <span slIcon><svg slGlyph [name]="kind.glyph"></svg></span>
            </span>
            <span slFabLabel>{{ kind.label }}</span>
          </button>
        }
      </div>
    </div>

    <sl-toast-region attach="viewport" placement="bottom" />

    <ng-template #undo let-message>
      <button slButton size="sm" type="button" variant="outline" (click)="remove(message.id)">
        Undo
      </button>
    </ng-template>
  `,
})
export class FabTasks {
  private readonly toasts = inject(SlToastService);

  readonly kinds = KINDS;
  readonly sections = SECTIONS;
  readonly tasks = signal(TASKS);
  readonly done = signal<number[]>([]);
  readonly section = signal<string | null>('tasks');
  /** The task each toast tells about, for its Undo. */
  private readonly told = new Map<string, number>();

  check(id: number, checked: boolean) {
    this.done.update((done) => (checked ? [...done, id] : done.filter((entry) => entry !== id)));
  }

  create(label: string, undo: NonNullable<ToastInput['actions']>) {
    const task: Task = {
      id: Date.now(),
      title: `New ${label.toLowerCase()}`,
      due: 'Today',
      team: 'Draft',
      tone: 'secondary',
    };
    this.tasks.update((tasks) => [task, ...tasks]);
    this.told.set(this.toasts.show({ title: `${label} created`, actions: undo }), task.id);
  }

  remove(toast: string) {
    this.tasks.update((tasks) => tasks.filter(({ id }) => id !== this.told.get(toast)));
    this.toasts.dismiss(toast);
  }
}
