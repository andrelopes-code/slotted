import { describe, expect, it } from 'vitest';

import contract from '../../../../specs/components/image-cropper/contract.json';
import { apiMetadataErrors, scenarioCoverageErrors } from '@slotted/storybook-workbench';
import { referencePageErrors, snippetFormatErrors } from '@slotted/storybook-workbench/testing';

import { ANGULAR_IMAGE_CROPPER_DOCS } from './image-cropper.docs';
import * as imageCropperStories from './image-cropper.stories';

const docs = ANGULAR_IMAGE_CROPPER_DOCS.imageCropper;

describe('Angular ImageCropper stories', () => {
  it('covers every required scenario', () => {
    expect(scenarioCoverageErrors(contract.scenarios.imageCropper, imageCropperStories)).toEqual(
      [],
    );
  });

  it('documents each public component API', () => {
    expect(apiMetadataErrors(contract.members.imageCropper, docs.api, contract.stateModel)).toEqual(
      [],
    );
  });

  it('answers the reference-page contract', () => {
    expect(
      referencePageErrors({
        docs,
        framework: 'Angular',
        member: contract.members.imageCropper,
        scenarioIds: contract.scenarios.imageCropper,
        stateModel: contract.stateModel,
      }),
    ).toEqual([]);
  });

  it('keeps curated Angular snippets formatted', async () => {
    const snippets = [...docs.snippets, ...docs.scenes.map((scene) => scene.snippet)];

    expect(await snippetFormatErrors(snippets)).toEqual([]);
  });
});
