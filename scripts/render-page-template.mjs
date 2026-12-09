import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';

// Render only the existing, synchronous template assignment. Browser listeners,
// timers, network calls and imports are deliberately outside this build step.
export function renderPageTemplate(root, filename, data) {
  const source = readFileSync(join(root, 'src', filename), 'utf8').replace(/import\s*\{[^}]+\}\s*from\s*['"][^'"]+['"];\s*/g, '');
  const assignment = /document\.querySelector\(['"]#[\w-]+['"]\)\.innerHTML\s*=\s*`/.exec(source);
  if (!assignment) throw new Error(`Missing initial page template: ${filename}`);
  const end = source.indexOf('`;', assignment.index + assignment[0].length);
  if (end < 0) throw new Error(`Unterminated initial page template: ${filename}`);
  let html = '';
  const mount = {set innerHTML(value) {html = value;}};
  const document = {
    querySelector: () => mount,
    createElement: () => ({}),
    head: {querySelector: () => ({}), append() {}, appendChild() {}}
  };
  runInNewContext(source.slice(0, end + 2), {...data, document}, {timeout: 1000});
  if (filename === 'downloads-page.js' && !html.includes('<h1')) {
    html = html.replace('<main>', '<main><h1 class="visually-hidden">TrolinkTek CarPlay Adapter Manuals and Downloads</h1>');
  }
  if (!html.includes('<main') || !html.includes('<h1')) throw new Error(`Incomplete page template: ${filename}`);
  return html;
}
