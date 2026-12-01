import {
  editStatusSentences,
  type DashboardEditContext,
  type DashboardEditSentence,
} from '@slotted/core/dashboard-grid';
import type { DashboardGridMessages, FamilyTranslator } from '@slotted/core/i18n';

import { useMediaQuery } from '../picker-panel/use-media-query';

/**
 * The words of the edit status: the consumer's `editStatus` whole when it is
 * written, otherwise one sentence per gesture the grid offers now.
 */
export function useEditStatus(
  t: FamilyTranslator<DashboardGridMessages>,
  tiles: DashboardEditContext['tiles'],
  sizeClass: DashboardEditContext['sizeClass'],
): string {
  const coarse = useMediaQuery('(pointer: coarse)');
  const fine = useMediaQuery('(any-pointer: fine)');

  const written = t('editStatus');
  if (written !== '') return written;

  return editStatusSentences({ coarse, fine, sizeClass, tiles })
    .map((sentence) => sentenceText(t, sentence))
    .join(' ');
}

function sentenceText(
  t: FamilyTranslator<DashboardGridMessages>,
  sentence: DashboardEditSentence,
): string {
  switch (sentence.key) {
    case 'editStatusMove':
      return t('editStatusMove', sentence.values);
    case 'editStatusKeys':
      return t('editStatusKeys', sentence.values);
    case 'editStatusResize':
      return t('editStatusResize');
    case 'editStatusHandle':
      return t('editStatusHandle');
  }
}
