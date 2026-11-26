import { Button } from '@slotted/react/button';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderArea,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';

export default function PageHeaderWhen() {
  return (
    <PageHeader>
      <PageHeaderTitleArea>
        <PageHeaderTitleRow>
          <PageHeaderTitle>
            <PageHeaderHeading data-when="expanded">
              Third-quarter tax compliance report
            </PageHeaderHeading>
            <PageHeaderHeading data-when="snapped">Tax compliance · Q3</PageHeaderHeading>
            <PageHeaderSubheading data-when="expanded">
              Consolidated across the 14 branches
            </PageHeaderSubheading>
          </PageHeaderTitle>
          <PageHeaderActions>
            <Button variant="outline">Export PDF</Button>
          </PageHeaderActions>
        </PageHeaderTitleRow>
      </PageHeaderTitleArea>
      <PageHeaderArea>
        <PageHeaderContent>
          <PageHeaderDescription>
            Sales, payroll, and excise tax reconciliation by branch, with the discrepancies flagged
            by internal audit and the remediation deadline for each one.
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
