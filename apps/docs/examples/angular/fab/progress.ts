import { Component, computed, effect, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const FILES = [
  { name: 'Price list.pdf', note: 'Shared with sales', size: '1.2 MB' },
  { name: 'Reno floor plan.png', note: 'Only you', size: '840 KB' },
  { name: 'March payroll.xlsx', note: 'Finance', size: '96 KB' },
];

@Component({
  selector: 'app-fab-progress',
  imports: [
    SlContainer,
    SlFab,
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
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Files</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Files" fill="inset" inset variant="ruled">
          @for (entry of files(); track entry.name) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.name }}</span>
                  <span slListItemDescription>{{ entry.note }}</span>
                </div>
                <div slListItemEnd>{{ entry.size }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton [progress]="progress()" (click)="progress.set(0)" (complete)="add()">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="upload"></svg></span>
          </span>
          <span slFabLabel>Upload a photo</span>
        </button>
      </div>
    </div>
  `,
})
export class FabProgress {
  readonly files = signal(FILES);
  readonly progress = signal<number | null>(null);
  private readonly uploading = computed(() => {
    const progress = this.progress();

    return progress !== null && progress < 100;
  });

  constructor() {
    /* The application's own upload reports here. */
    effect((onCleanup) => {
      if (!this.uploading()) return;

      const timer = setInterval(() => {
        this.progress.update((progress) => Math.min(100, (progress ?? 0) + 4));
      }, 120);
      onCleanup(() => clearInterval(timer));
    });
  }

  add() {
    this.files.update((files) => {
      const name = `Dock photo ${files.length - FILES.length + 1}.jpg`;

      return [{ name, note: 'Only you', size: '3.4 MB' }, ...files];
    });
  }
}
