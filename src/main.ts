import { DocumentParser } from './parsing/documentParser.js';
import { DocumentSummariser } from './ai/documentSummariser.ts';

async function main() {
  const sourceFile = './Test techniques.pptx';
  const parsedMarkdownFile = 'output.md';
  const finalStudyGuide = 'study-guide.html';

  const parsedMarkdown = await DocumentParser.parseDocument(sourceFile);
  DocumentParser.saveDocument(parsedMarkdown, parsedMarkdownFile);

  await DocumentSummariser.summariseDocument(
    parsedMarkdownFile,
    finalStudyGuide,
  );
}

main();
