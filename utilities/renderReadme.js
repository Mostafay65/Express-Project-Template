import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const readmePath = join(dirname(fileURLToPath(import.meta.url)), '..', 'README.md');

marked.setOptions({
  gfm: true,
  breaks: false
});

const renderReadme = () => {
  const markdown = readFileSync(readmePath, 'utf8').replace(/^# [^\n]+\n+/, '');
  return marked.parse(markdown);
};

export default renderReadme;
