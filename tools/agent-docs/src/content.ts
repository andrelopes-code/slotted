import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { parseTopic, type Topic } from './guidelines.ts';
import { parseSkill, type Skill } from './skills.ts';

/** Files of `content/guidelines` that are not topics; `writing-rules.md` is never published. */
export const NOT_TOPICS = new Set(['README.md', 'choosing.md', 'writing-rules.md', 'index.md']);

export interface Content {
  readme: string;
  /** Which family answers which task: the families that are near one another, side by side. */
  choosing: string;
  topics: Topic[];
  topicSources: Map<string, string>;
  skills: Map<string, Skill>;
}

export function contentDir(root: string): string {
  return join(root, 'tools/agent-docs/content');
}

export function loadContent(root: string): Content {
  const guidelines = join(contentDir(root), 'guidelines');
  const skillsDir = join(contentDir(root), 'skills');
  const topicSources = new Map<string, string>();
  for (const file of existsSync(guidelines) ? readdirSync(guidelines).sort() : [])
    if (file.endsWith('.md') && !NOT_TOPICS.has(file))
      topicSources.set(file, readFileSync(join(guidelines, file), 'utf8'));
  const skills = new Map<string, Skill>();
  for (const name of existsSync(skillsDir) ? readdirSync(skillsDir).sort() : [])
    if (existsSync(join(skillsDir, name, 'SKILL.md')))
      skills.set(name, parseSkill(readFileSync(join(skillsDir, name, 'SKILL.md'), 'utf8')));
  const page = (file: string) =>
    existsSync(join(guidelines, file)) ? readFileSync(join(guidelines, file), 'utf8') : '';

  return {
    readme: page('README.md'),
    choosing: page('choosing.md'),
    topics: [...topicSources].map(([file, source]) => parseTopic(file, source)),
    topicSources,
    skills,
  };
}
