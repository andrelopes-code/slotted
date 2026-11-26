import { Avatar } from '@slotted/react/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@slotted/react/breadcrumb';
import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { MenuItem } from '@slotted/react/menu';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderArea,
  PageHeaderBack,
  PageHeaderBreadcrumbs,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderFigure,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderNav,
  PageHeaderNavigation,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
  PageHeaderVisual,
} from '@slotted/react/page-header';
import { Tag } from '@slotted/react/tag';
import { Toolbar, ToolbarItem, ToolbarOverflow } from '@slotted/react/toolbar';

export default function PageHeaderNarrow() {
  return (
    <PageHeader>
      <PageHeaderTitleArea>
        <PageHeaderNav>
          <PageHeaderBack href="#">Shipments</PageHeaderBack>
          <PageHeaderBreadcrumbs>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Logistics</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Shipments</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>SH-88213</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </PageHeaderBreadcrumbs>
        </PageHeaderNav>
        <PageHeaderTitleRow>
          <PageHeaderVisual>
            <Avatar name="Pacific Cold Chain" shape="square" size="lg" tone="info" />
          </PageHeaderVisual>
          <PageHeaderTitle>
            <PageHeaderHeading>Shipment SH-88213</PageHeaderHeading>
            <PageHeaderMarks>
              <Tag tone="danger">Delayed</Tag>
            </PageHeaderMarks>
            <PageHeaderSubheading>Pacific Cold Chain · Seattle to Reno</PageHeaderSubheading>
          </PageHeaderTitle>
          <PageHeaderActions>
            <Toolbar aria-label="Shipment actions" overflow="menu">
              <ToolbarItem counterpart={<MenuItem>Track</MenuItem>}>
                <Button variant="ghost">Track</Button>
              </ToolbarItem>
              <ToolbarItem counterpart={<MenuItem>Reschedule</MenuItem>}>
                <Button variant="outline">Reschedule</Button>
              </ToolbarItem>
              <ToolbarItem>
                <Button tone="accent">Notify carrier</Button>
              </ToolbarItem>
              <ToolbarOverflow />
            </Toolbar>
          </PageHeaderActions>
          <PageHeaderNavigation>
            <IconButton aria-label="Previous shipment" variant="ghost">
              <Glyph name="chevron-left" />
            </IconButton>
            <IconButton aria-label="Next shipment" variant="ghost">
              <Glyph name="chevron-right" />
            </IconButton>
          </PageHeaderNavigation>
        </PageHeaderTitleRow>
      </PageHeaderTitleArea>
      <PageHeaderArea>
        <PageHeaderFigure>
          <Avatar name="Refrigerated trailer" shape="square" size="xl" tone="secondary" />
        </PageHeaderFigure>
        <PageHeaderContent>
          <PageHeaderDescription>
            Refrigerated load of 18 pallets, held at the Portland cross-dock since 06:40 for a
            carrier inspection.
          </PageHeaderDescription>
        </PageHeaderContent>
      </PageHeaderArea>
      <PageHeaderControls>
        <PageHeaderToggle />
        <PageHeaderPin />
      </PageHeaderControls>
    </PageHeader>
  );
}
