import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

/**
 * The files this branch changed: those changed since the merge base with
 * `origin/main` (the commits not pushed yet), the uncommitted ones and the
 * untracked ones. `all` lists every file git knows instead.
 */
export function changedFiles({ all = false } = {}) {
  const base = git('merge-base', 'HEAD', 'origin/main')?.trim() || 'HEAD';
  const listed = (
    all
      ? [git('ls-files', '--cached', '--others', '--exclude-standard') ?? '']
      : [
          git('diff', '--name-only', '--diff-filter=ACMR', base) ?? '',
          git('diff', '--name-only', '--diff-filter=ACMR') ?? '',
          git('ls-files', '--others', '--exclude-standard') ?? '',
        ]
  )
    .join('\n')
    .split('\n')
    .filter((file) => file !== '' && existsSync(file));

  return [...new Set(listed)];
}

function git(...args) {
  const result = spawnSync('git', args, { encoding: 'utf8' });
  return result.status === 0 ? result.stdout : null;
}
