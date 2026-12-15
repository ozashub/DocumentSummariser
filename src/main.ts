import { DocumentParser } from './parsing/documentParser.js';
import { DocumentSummariser } from './ai/documentSummariser.ts';

const sourceFiles = './Assignment 13.2 workshop.pdf';
const parsedMarkdownFiles = './Assignment 13.2 workshop.md';
const finalStudyGuide = 'study-guide.html';

const parsedMarkdown = await DocumentParser.parseDocument(sourceFiles);
await DocumentParser.saveDocument(parsedMarkdown, parsedMarkdownFiles);

const html = await DocumentSummariser.summariseDocument(parsedMarkdown);
if (html) {
  DocumentSummariser.saveToHTML(html, finalStudyGuide);
}
