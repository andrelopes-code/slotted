import { Avatar } from '@slotted/react/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@slotted/react/breadcrumb';
import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';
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
  PageHeaderNotice,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
  PageHeaderVisual,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Tag } from '@slotted/react/tag';

const ACTIONS = ['Track', 'Reschedule', 'Notify carrier'];

export default function PageHeaderNarrow() {
  return (
    <Stack gap={8}>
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
              <PageHeaderSubheading>Pacific Cold Chain · Seattle to Reno</PageHeaderSubheading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <OverflowMenu label="Shipment actions" />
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
          <PageHeaderNotice tone="danger" value="06:40">
            Held at the Portland cross-dock since
          </PageHeaderNotice>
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

      {/* The extreme content: one line each, no marks, no action on a line of its own. */}
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderVisual>
              <Avatar name="Northwind Freight" size="md" />
            </PageHeaderVisual>
            <PageHeaderTitle>
              <PageHeaderHeading>
                Carrier invoice INV-2026-118734 for the Pacific Northwest region
              </PageHeaderHeading>
              <PageHeaderMarks>
                <Tag size="sm">Freight</Tag>
                <Tag size="sm">Q4</Tag>
                <Tag size="sm" tone="warning">
                  Under review
                </Tag>
              </PageHeaderMarks>
              <PageHeaderSubheading>
                Northwind Freight LLC · Net 45 · Tacoma, Portland and Boise fleets
              </PageHeaderSubheading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <OverflowMenu label="Invoice actions" />
            </PageHeaderActions>
          </PageHeaderTitleRow>
          <PageHeaderNotice value="$12,480.00">Difference to resolve</PageHeaderNotice>
        </PageHeaderTitleArea>
      </PageHeader>
    </Stack>
  );
}

/** Every labelled action of the record, behind one icon on a narrow header. */
function OverflowMenu({ label }: { label: string }) {
  return (
    <Menu>
      <MenuTrigger
        render={(props) => (
          <IconButton {...props} aria-label={label} variant="ghost">
            <Glyph name="ellipsis" />
          </IconButton>
        )}
      />
      <MenuContent>
        {ACTIONS.map((action) => (
          <MenuItem key={action}>{action}</MenuItem>
        ))}
      </MenuContent>
    </Menu>
  );
}
