import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import TurndownService from 'turndown'

const releases = {
  '3.0.0': { id: 49, slug: 'aurora-v3-0-0-patch-notes-november-1st-2026', releasedOn: '2026-11-01' },
  '3.1.0': { id: 1268, slug: 'aurora-v3-1-0-patch-notes-november-3rd-2026', releasedOn: '2026-11-03' },
  '3.2.0': { id: 1302, slug: 'aurora-v3-2-0-patch-notes-november-5th-2026', releasedOn: '2026-11-05' },
  '3.3.0': {
    id: 1335,
    slug: 'aurora-v3-3-0-patch-notes-november-10th-2026',
    releasedOn: '2026-11-10',
    // Posts whose rules are in the first post of another topic, by post number.
    linkedTopics: { 4: 1371 },
  },
  '3.3.1': {
    id: 1386,
    slug: 'aurora-v3-3-1-patch-notes-november-14th-2026',
    releasedOn: '2026-11-14',
    // The merger replaces a section with a later one of the same title, and
    // v1.0.0's "Terraforming Update" holds the base terraforming rules.
    renamedSections: { 'Terraforming Update': 'Terraforming and Dominant Terrain' },
  },
  // Set releasedOn, the slug and the manifest entry once Steve releases it.
  '3.4.0': { id: 1444, slug: 'version-3-4-0-patch-notes-unreleased', releasedOn: null },
}
const versionIndex = process.argv.indexOf('--version')
const version = process.argv[versionIndex + 1]
const release = versionIndex === -1 ? undefined : releases[version]
if (!release) throw new Error(`Pass --version with one of: ${Object.keys(releases).join(', ')}`)
const topicUrl = `https://aurora4x.com/t/${release.slug}/${release.id}`
const outputDirectory = new URL(`../public/docs/v${version}/`, import.meta.url)
const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' })

// Keep original full-size images, without Discourse's lightbox controls/metadata.
converter.addRule('discourseImage', {
  filter: node => node.nodeName === 'A' && node.classList.contains('lightbox'),
  replacement: (_content, node) => {
    const image = node.querySelector('img')
    if (!image) throw new Error('Discourse lightbox has no image')
    return `\n\n![${image.getAttribute('alt') || 'image'}](${new URL(node.getAttribute('href'), topicUrl)})\n\n`
  },
})
converter.addRule('emoji', {
  filter: node => node.nodeName === 'IMG' && node.classList.contains('emoji'),
  replacement: () => '',
})
converter.addRule('spoiler', {
  filter: node => node.classList.contains('spoiler'),
  replacement: content => `||${content.trim()}||`,
})
converter.addRule('table', {
  filter: 'table',
  replacement: (_content, node) => {
    const rows = Array.from(node.querySelectorAll('tr'), row =>
      Array.from(row.querySelectorAll('th, td'), cell =>
        converter.turndown(cell.innerHTML).trim().replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ')))
    if (!rows.length) return ''
    const line = cells => `| ${cells.join(' | ')} |`
    return `\n\n${[line(rows[0]), line(rows[0].map(() => '---')), ...rows.slice(1).map(line)].join('\n')}\n\n`
  },
})

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  })
  if (!response.ok) throw new Error(`${response.status} fetching ${url}`)
  return response.json()
}

async function fetchTopic() {
  const topic = await fetchJson(`${topicUrl}.json`)
  const posts = new Map(topic.post_stream.posts.map(post => [post.id, post]))
  const stream = topic.post_stream.stream
  while (stream.some(id => !posts.has(id))) {
    const missingIndex = stream.findIndex(id => !posts.has(id))
    const page = await fetchJson(`${topicUrl}/${missingIndex + 1}.json`)
    const previousCount = posts.size
    for (const post of page.post_stream.posts) posts.set(post.id, post)
    if (posts.size === previousCount) throw new Error(`Pagination made no progress at post ${missingIndex + 1}`)
  }
  const linked = {}
  for (const [postNumber, id] of Object.entries(release.linkedTopics ?? {})) {
    linked[postNumber] = await fetchJson(`https://aurora4x.com/t/${id}.json`)
  }
  return { topic, posts: [...posts.values()], linked }
}

function cleanHtml(html) {
  return html
    // Turndown drops the empty video placeholder, so link the video instead.
    .replace(/<div class="video-placeholder-container" data-video-src="([^"]+)"[^>]*>\s*<\/div>/g, '<p><a href="$1">Video</a></p>')
    // A line break after the opening ** leaves the forum with literal markers instead of a subheading.
    .replace(/\*\*<br\s*\/?>\s*([^<*]+)\*\*/g, '<strong>$1</strong>')
    // Steve sometimes bolds only a word's first letter by accident.
    .replace(/<strong>(\w)<\/strong>(?=\w)/g, '$1')
}

function convertHtml(html) {
  return converter.turndown(cleanHtml(html))
    // Required cleanup for older Discourse linked-image markup.
    .replace(/\[!\[image\]\(([^)]+)\)[\s\S]*?\]\(([^)]+?)(?:\s+"image")?\)/g,
      (_match, _thumbnail, full) => `![image](${full})`)
    .replace(/^image\d+×\d+\s+[\d.]+ [KMG]B$/gm, '')
    .replace(/^[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function canonicalTitle(title) {
  // Preserve existing section anchors that used straight quotation marks.
  return title.replace(/[‘’]/g, "'")
}

function sourceLink(postNumber) {
  return `[Source: Aurora forum, post ${postNumber}](${topicUrl}/${postNumber})`
}

function convertPost(post) {
  const markdown = convertHtml(post.cooked)
  if (post.post_number === 1) {
    const start = markdown.indexOf('**Bug Fixes**')
    if (start === -1) throw new Error('Cannot find Bug Fixes in the opening post; review its structure')
    // v3.0.0 opens with an index of its own posts; any other opening text is a warning to keep.
    const opening = markdown.slice(0, start).trim()
    const warning = opening && !opening.startsWith('**Major Changes**') ? `\n\n${opening}` : ''
    return markdown.slice(start)
      .replace(/^\*\*(Bug Fixes|Minor Changes|Database Changes.*?)\*\*$/gm, `**v${version} $1**`)
      .replace(/^(\*\*.+?\*\*)$/gm, `$1\n\n${sourceLink(post.post_number)}`)
      .replace(sourceLink(post.post_number), link => link + warning)
  }
  const [firstLine, ...body] = markdown.split('\n')
  const forumTitle = canonicalTitle(firstLine.replace(/^\*\*|\*\*$/g, '').trim())
  const title = release.renamedSections?.[forumTitle] ?? forumTitle
  if (!title || firstLine.startsWith('[')) throw new Error(`Cannot identify title of post ${post.post_number}`)
  // The app splits on standalone bold lines. Keep subsection titles inside
  // their parent post instead of silently dropping them from topic routing.
  const linked = linkedTopics.get(post.post_number)
  const text = linked
    ? `[Full post: ${linked.topic.title}](${linked.url})\n\n${convertHtml(linked.post.cooked)}`
    : body.join('\n').trim()
  const content = text.replace(/^\*\*(.+?)\*\*\s*$/gm, '### $1')
  return `**${title}**\n\n${sourceLink(post.post_number)}\n\n${content}`
}

const sourceIndex = process.argv.indexOf('--source-json')
const source = sourceIndex === -1
  ? await fetchTopic()
  : JSON.parse(await readFile(process.argv[sourceIndex + 1], 'utf8'))
if (source.topic.id !== release.id || !source.topic.title.includes(version)
  || /unreleased/i.test(source.topic.title) !== !release.releasedOn) {
  throw new Error('The forum title/version has changed; review the release metadata before importing')
}
const receivedIds = new Set(source.posts.map(post => post.id))
const missingIds = source.topic.post_stream.stream.filter(id => !receivedIds.has(id))
if (missingIds.length) throw new Error(`Missing source posts: ${missingIds.join(', ')}`)
const posts = source.posts
  .filter(post => post.username === 'AuroraSteve' && post.post_type === 1 && post.cooked.trim())
  .sort((a, b) => a.post_number - b.post_number)
if (posts.length !== source.topic.posts_count) throw new Error('Unexpected author/system-post counts; review source before importing')
const linkedTopics = new Map(Object.entries(release.linkedTopics ?? {}).map(([postNumber, id]) => {
  const topic = source.linked?.[postNumber]
  const post = topic?.post_stream.posts.find(entry => entry.post_number === 1)
  if (topic?.id !== id || post?.username !== 'AuroraSteve') throw new Error(`Missing or unexpected linked topic ${id}`)
  return [Number(postNumber), { topic, post, url: `https://aurora4x.com/t/${topic.slug}/${id}` }]
}))
// A note can hand its rules off to another topic. Stop on any topic the site doesn't have.
const launchTopic = 40
const importedTopics = new Set([launchTopic, ...Object.values(releases).flatMap(entry => [entry.id, ...Object.values(entry.linkedTopics ?? {})])])
for (const post of posts) {
  for (const [url, id] of post.cooked.matchAll(/https:\/\/aurora4x\.com\/t\/[^/"]+\/(\d+)/g)) {
    if (!importedTopics.has(Number(id))) throw new Error(`Post ${post.post_number} points to ${url}; add it to linkedTopics if it holds the rules`)
  }
}
const markdown = `${posts.map(convertPost).join('\n\n')}\n`
const titles = [...markdown.matchAll(/^\*\*(.+?)\*\*\s*$/gm)].map(match => match[1])
if (new Set(titles).size !== titles.length) throw new Error('Duplicate section titles in converted content')
const provenance = {
  source: topicUrl,
  title: source.topic.title,
  version,
  unreleased: /unreleased/i.test(source.topic.title),
  releasedOn: release.releasedOn,
  retrievedAt: new Date().toISOString(),
  latestSourceUpdate: posts.map(post => post.updated_at).sort().at(-1),
  postCount: posts.length,
  sectionCount: titles.length,
  skippedSystemPostNumbers: source.posts.filter(post => !posts.includes(post)).map(post => post.post_number).sort((a, b) => a - b),
  markdownSha256: createHash('sha256').update(markdown).digest('hex'),
  posts: posts.map(post => ({ id: post.id, number: post.post_number, updatedAt: post.updated_at })),
  linkedPosts: [...linkedTopics].map(([postNumber, { post, url }]) => ({ fromPost: postNumber, source: url, id: post.id, updatedAt: post.updated_at })),
}
await mkdir(outputDirectory, { recursive: true })
await writeFile(new URL('01-patch-notes.md', outputDirectory), markdown)
await writeFile(new URL('source.json', outputDirectory), `${JSON.stringify(provenance, null, 2)}\n`)
console.log(`Imported ${posts.length} posts / ${titles.length} sections to ${fileURLToPath(outputDirectory)}`)
console.log('Review manifest.sectionMap and versionTopics before publishing new sections.')
