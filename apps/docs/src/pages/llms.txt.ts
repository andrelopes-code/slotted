import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';

import {
  AGENT_BINDING_LABELS,
  AGENT_BINDINGS,
  agentFamilies,
  agentGuidelines,
  agentSkills,
  agentSummary,
} from '../lib/agent-docs';
import { SITE_NAME, sitePath } from '../lib/site';

/**
 * The index an agent reads first (llmstxt.org): one line per foundation page,
 * then, per binding, one line per family, token page, guideline page, skill
 * and the skills index.
 */
export const GET: APIRoute = async () => {
  const introduction = await getEntry('foundations', 'introduction');
  if (introduction === undefined) throw new Error('the introduction foundation page is missing');

  const foundations = (await getCollection('foundations')).sort(
    (a, b) => a.data.order - b.data.order,
  );

  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${introduction.data.description}`,
    '',
    '## Foundations',
    '',
  ];
  for (const page of foundations) {
    lines.push(`${link(page.data.title, `/foundations/${page.id}.md`)}: ${page.data.description}`);
  }
  lines.push('');
  for (const binding of AGENT_BINDINGS) {
    lines.push(`## ${AGENT_BINDING_LABELS[binding]} components`, '');
    for (const family of agentFamilies(binding)) {
      lines.push(
        `${link(family, `/${binding}/components/${family}.md`)}: ${agentSummary(binding, family)}`,
      );
    }
    lines.push('', `## ${AGENT_BINDING_LABELS[binding]} utilities`, '');
    lines.push(link('index', `/${binding}/utilities/index.md`));
    lines.push('', `## ${AGENT_BINDING_LABELS[binding]} tokens`, '');
    lines.push(link('tokens', `/${binding}/tokens.md`));
    lines.push('', `## ${AGENT_BINDING_LABELS[binding]} guidelines`, '');
    for (const page of agentGuidelines(binding))
      lines.push(link(page, `/${binding}/guidelines/${page}.md`));
    lines.push('', `## ${AGENT_BINDING_LABELS[binding]} skills`, '');
    lines.push(link('index', `/${binding}/skills/index.md`));
    for (const skill of agentSkills(binding))
      lines.push(link(skill, `/${binding}/skills/${skill}/SKILL.md`));
    lines.push('');
  }
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

const link = (label: string, path: string): string => `- [${label}](${sitePath(path)})`;
