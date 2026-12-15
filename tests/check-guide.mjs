import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const guide = readFileSync(new URL('../AGENTS.md',import.meta.url),'utf8');
const snippet = readFileSync(new URL('../INCLUDE.md',import.meta.url),'utf8');
const readme = readFileSync(new URL('../README.md',import.meta.url),'utf8');
assert.ok(readme.includes(snippet));
for (const file of [snippet, guide]) {
  const example = file.slice(file.indexOf('For a business question'));
  assert.match(example,/Who owes us money\?[\s\S]+topolo_whoami[\s\S]+receivable[\s\S]+topolo_get_action[\s\S]+topolo_list_resources[\s\S]+topolo_validate_action[\s\S]+topolo_read_action/);
  assert.match(example,/minor units/);
  assert.match(example,/ask which one to use before validation or any report read/);
  assert.match(example,/complete empty report/);
  assert.match(example,/video advert[\s\S]*agents\.list[\s\S]*agent_contracts\.list[\s\S]*topolo_run_agent/);
  assert.match(example,/same idempotency key/);
  assert.match(example,/Verify the native artifact/);
  assert.match(example,/reports\.aged_receivables\.get/);
  assert.match(example,/verified Agent workspace[\s\S]+invocation\.targetResources/);
}
assert.doesNotMatch(guide+snippet+readme,/\/Users\/|org_topolo_platform|topolo-platform setup|ash@topolo/);
for(const word of ['decisions','native','follow-up','approval','topolo_find_actions','topolo_search_actions','topolo_search_applications'])
  for(const file of [guide,snippet]) assert.ok(file.toLowerCase().includes(word),word);
assert.ok(readme.indexOf('topolo auth login')<readme.indexOf('\ntopolo setup\n'));
export function checkConsumers(cli,mcp,plugin) {

  assert.ok(cli && mcp && plugin, 'Supply the CLI, MCP and plugin source directories together.');
  const source = (root,path)=>readFileSync(join(root,path),'utf8');
  const tools=source(mcp,'src/tools.ts')+source(mcp,'src/action-secret-tools.ts');
  const ids = new Set((guide+snippet).match(/\btopolo_[a-z_]+\b/g));
  for(const id of ids) assert.match(tools,new RegExp("name:\\s*['\"]"+id+"['\"]"),id);
  for(const text of [source(cli,'skills/topolo/SKILL.md'),source(plugin,'skills/topolo-operations/SKILL.md')])
    assert.ok(text.includes(snippet),'Refresh the pinned instructions in the consumer.');
  const index = source(cli,'src/index.ts');
  for (const command of ['Find','Guide','Actions','Setup','Doctor','Apps'])
    assert.ok(index.includes('register'+command+'Command(program)'),command);
  console.log('Verified CLI registrations, shared include and '+ids.size+' MCP names.');
}
if (typeof process !== 'undefined' && process.argv[1]?.endsWith('check-guide.mjs') && process.argv.length > 2) checkConsumers(...process.argv.slice(2));
console.log('Guide checks passed.');
