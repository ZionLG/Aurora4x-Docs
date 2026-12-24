# Updating Aurora documentation

The authoritative sources are Steve's topics in the forum's [Patch Notes category](https://aurora4x.com/c/patch-notes/6). The importer's `releases` table lists the ones it imports, from v3.0.0 (formerly titled v2.8.0) onward. Steve edits these posts after publishing them, so re-run the importer for recent versions too, and for an unreleased version each time he adds a post.

From `app/`, run the importer once for each version, then check the result:

```powershell
node scripts/sync-forum-docs.mjs --version 3.4.0
npx tsx scripts/validate-forum-docs.ts
npm run build
```

The importer reads the Discourse JSON topic, follows the complete `post_stream.stream` through paginated topic responses, and fails if any post is missing. It imports Steve's normal content posts and skips empty system posts. It refreshes existing posts too, because bug fixes and minor changes are edited into the opening post.

Conversion uses Turndown, retains tables, converts Discourse spoilers to `||...||`, replaces lightbox thumbnails with original images, and removes image metadata. Forum smileys are dropped and videos become links. The opening post's duplicate index is omitted, and a warning above its bug list is kept. Subheadings are converted to Markdown headings so the app's standalone-bold section parser keeps them with their parent post. Each section includes a source link. Existing straight-quote section titles are retained to preserve anchors; Steve's prose is otherwise retained.

The generated `public/docs/v{version}/source.json` records source post IDs/numbers, update dates, release date, omitted system posts, section count, and a hash of the Markdown. For a new version, add its topic ID, slug, and release date to the importer’s `releases` table and register it in the manifest. Confirm the live topic title and release status; search results may be stale. For repeatable offline conversion, pass `--source-json path/to/source.json` with an object containing the topic response as `topic`, the complete post array as `posts`, and any linked topics as `linked`, keyed by post number.

## Notes that point to another topic

Some notes hold no rules themselves and link to another topic, such as v3.3.0's "System Body Visuals". List these in the release's `linkedTopics` as post number to topic ID: the importer then uses that topic's first post as the section's text and records it under `linkedPosts` in `source.json`. The importer stops when a note links to a forum topic the archive doesn't have, so read that topic and add it.

## Repeated titles

The current view replaces a section with a later one of the same title. When a new note reuses a title without replacing the whole earlier section, give it another title in the release's `renamedSections`. The validator fails on a repeated title unless its route sets `replaces`.

## Unreleased versions

Set `releasedOn: null` in the importer, and `unreleased: true` with an empty date in the manifest. Its sections show as Planned beside the current rules, so none of its routes may use `replaces`. On release, set the date and the topic's new slug, remove `unreleased`, change the label, and import again.

## Routing

After importing, review every new section and add its route to `src/manifest.ts` `sectionMap`, then add the affected topic to `versionTopics`. The validator catches missing routes, duplicate titles, lost subheadings/tables, and incomplete source provenance. Review the content diff as well: source edits can change or remove existing details.

Empty system posts are recorded in each source file. The removed “Background Colour and Map Fonts” post is superseded by “Map Fonts in Config File”; old section bookmarks resolve to that section. The superseded v2.8.0 snapshot is retained only in Git history. Old in-app v2.8.0 links resolve to v3.0.0.
