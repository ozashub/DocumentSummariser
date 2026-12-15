import { DocumentParser } from './parsing/documentParser.js';
import { DocumentSummariser } from './ai/documentSummariser.ts';

const sourceFiles = './test_data/11B1.pptx';
const parsedMarkdownFiles = './test_data/11B1.md';
const finalStudyGuide = 'study-guide.html';

const parsedMarkdown = await DocumentParser.parseDocument(sourceFiles);
await DocumentParser.saveDocument(parsedMarkdown, parsedMarkdownFiles);

const html = await DocumentSummariser.summariseDocument(parsedMarkdown);
if (html) {
  DocumentSummariser.saveToHTML(html, finalStudyGuide);
}
