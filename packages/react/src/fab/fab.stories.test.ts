import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/fab/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { REACT_FAB_DOCS } from './fab.docs';
import * as fabStories from './fab.stories';

const docs = REACT_FAB_DOCS.fab;

describe('Fab stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.fab, fabStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(apiMetadataErrors(contract.members.fab, docs.api, contract.stateModel)).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs,
        framework: 'React',
        member: contract.members.fab,
        scenarioIds: contract.scenarios.fab,
      }),
    ).toEqual([]);
  });

  it('keeps curated snippets formatted', async () => {
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];

    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
