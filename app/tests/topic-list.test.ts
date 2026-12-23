import assert from 'node:assert/strict'
import test from 'node:test'
import { buildTopicList } from '../scripts/topic-list'

const section = (title: string, more = {}) => ({ title, content: '', version: '1.0.0', ...more })

test('the topic list gives each topic its Markdown address and current sections, by category', () => {
  const list = buildTopicList(
    [{ id: 'galaxy', label: 'Galaxy' }, { id: 'empty', label: 'Empty' }],
    [{
      topic: { id: 'systems-and-bodies', title: 'Systems & Bodies', category: 'galaxy' },
      sections: [section('Black Holes'), section('Orbit Fix', { kind: 'bugfix' }), section('Old Rule', { deprecatedBy: '2.0.0' }), section('Rogue Planets')],
    }],
    'https://docs.example',
  )
  assert.ok(list.endsWith('\n## Galaxy\n\n- [Systems & Bodies](https://docs.example/current/systems-and-bodies.md): Black Holes; Rogue Planets\n'))
  assert.ok(!list.includes('## Empty'))
})
