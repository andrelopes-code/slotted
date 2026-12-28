import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/tab-bar/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { ANGULAR_TAB_BAR_DOCS } from './tab-bar.docs';
import * as tabBarStories from './tab-bar.stories';

const docs = ANGULAR_TAB_BAR_DOCS.tabBar;

describe('Angular TabBar stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.tabBar, tabBarStories)).toEqual([]);
  });

  it('documents each public component API', () => {
    expect(apiMetadataErrors(contract.members.tabBar, docs.api, contract.stateModel)).toEqual([]);
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs,
        framework: 'Angular',
        member: contract.members.tabBar,
        scenarioIds: contract.scenarios.tabBar,
        stateModel: contract.stateModel,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];

    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
