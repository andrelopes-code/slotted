import { useEffect, useState } from 'react';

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

const FILES = [
  { name: 'Price list.pdf', note: 'Shared with sales', size: '1.2 MB' },
  { name: 'Reno floor plan.png', note: 'Only you', size: '840 KB' },
  { name: 'March payroll.xlsx', note: 'Finance', size: '96 KB' },
];

export default function FabProgress() {
  const [files, setFiles] = useState(FILES);
  const [progress, setProgress] = useState<number | null>(null);
  const uploading = progress !== null && progress < 100;

  /* The application's own upload reports here. */
  useEffect(() => {
    if (!uploading) return undefined;

    const timer = setInterval(() => {
      setProgress((current) => Math.min(100, (current ?? 0) + 4));
    }, 120);

    return () => clearInterval(timer);
  }, [uploading]);

  function handleComplete() {
    const name = `Dock photo ${files.length - FILES.length + 1}.jpg`;
    setFiles([{ name, note: 'Only you', size: '3.4 MB' }, ...files]);
  }

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Files</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Files" fill="inset" inset variant="ruled">
          {files.map((entry) => (
            <ListItem key={entry.name}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.name}</ListItemLabel>
                  <ListItemDescription>{entry.note}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.size}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton progress={progress} onClick={() => setProgress(0)} onComplete={handleComplete}>
          <FabIcon>
            <Icon>
              <Glyph name="upload" />
            </Icon>
          </FabIcon>
          <FabLabel>Upload a photo</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
