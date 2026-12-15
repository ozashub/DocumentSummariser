import { DocumentParser } from './parsing/documentParser.js';
import { DocumentSummariser } from './ai/documentSummariser.ts';
import { CLI } from './cli.js';
import { Usage } from './ai/usage.js';

const sourceFiles = await CLI.getFiles();

if (sourceFiles) {
  const startedAt = performance.now();
  const finalStudyGuide = 'study-guide.html';

  const parsedMarkdown = await DocumentParser.parseDocument(sourceFiles);

  const html = await DocumentSummariser.summariseDocument(parsedMarkdown);
  if (html) {
    DocumentSummariser.saveToHTML(html, finalStudyGuide);
  }

  console.log(
    `Total time: ${Usage.formatDuration(performance.now() - startedAt)}`,
  );
} else {
  console.log('No files selected.');
}
