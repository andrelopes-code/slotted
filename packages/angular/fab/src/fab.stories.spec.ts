import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/fab/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { ANGULAR_FAB_DOCS } from './fab.docs';
import * as fabStories from './fab.stories';

const docs = ANGULAR_FAB_DOCS.fab;

describe('Angular Fab stories', () => {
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
        framework: 'Angular',
        member: contract.members.fab,
        scenarioIds: contract.scenarios.fab,
        stateModel: contract.stateModel,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];

    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
