import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Build-time only: every public family with a contract under `specs/components/`.
 * Resolved from the working directory, because a bundled server chunk no
 * longer sits where its source file did.
 */
const specsRoot = resolve(process.cwd(), '../../specs/components');

export function specifiedFamilies(): string[] {
  return readdirSync(specsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((family) => readContract(family).public !== false)
    .sort();
}

export function familyTitle(family: string): string {
  const title = family.replace(/-/g, ' ');
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export interface FamilyCatalog {
  group: string;
  summary: string;
}

/** The shelf and the one-sentence summary a family's contract declares. */
export function familyCatalog(family: string): FamilyCatalog {
  return readContract(family).catalog;
}

interface FamilyContract {
  catalog: FamilyCatalog;
  /** `false` for a shell other families are built on. */
  public?: boolean;
}

/* Every page draws the sidebar, and the sidebar reads every contract: a build
   reads each one once. The development server reads it on every call, so an
   edited contract shows on the next request. */
const contracts = new Map<string, FamilyContract>();

function readContract(family: string): FamilyContract {
  const cached = contracts.get(family);
  if (cached) return cached;

  const contract = JSON.parse(
    readFileSync(resolve(specsRoot, family, 'contract.json'), 'utf8'),
  ) as FamilyContract;
  if (import.meta.env.PROD) contracts.set(family, contract);

  return contract;
}
