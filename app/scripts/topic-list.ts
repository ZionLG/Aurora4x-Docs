import type { Category, Topic } from '../src/manifest'
import type { MergedSection } from '../src/utils/mergeContent'

/** One topic with the sections its Markdown export holds. */
export interface ListedTopic {
  topic: Topic
  sections: MergedSection[]
}

/** The plain list of every topic at /llms.txt, for readers that run no JavaScript, such as AI tools. */
export function buildTopicList(categories: Category[], listed: ListedTopic[], origin: string): string {
  const parts = [
    '# Aurora 4x Documentation Archive',
    '',
    '> Aurora 4x mechanics from the official release notes, one page a topic, each merged up to the latest version.',
    '',
    'Each link opens a topic as Markdown. After it are the sections the page holds, so search this list for a subject first. Bug fixes and deprecated sections are on the pages but not listed here.',
  ]
  for (const category of categories) {
    const inCategory = listed.filter(({ topic }) => topic.category === category.id)
    if (inCategory.length === 0) continue
    parts.push('', `## ${category.label}`, '')
    for (const { topic, sections } of inCategory) {
      const titles = sections
        .filter(section => section.kind !== 'bugfix' && section.deprecatedBy === undefined)
        .map(section => section.title)
      parts.push(`- [${topic.title}](${origin}/current/${topic.id}.md)${titles.length === 0 ? '' : `: ${titles.join('; ')}`}`)
    }
  }
  return `${parts.join('\n')}\n`
}
