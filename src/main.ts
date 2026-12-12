import { DocumentParser } from './parsing/documentParser.js';
import { DocumentSummariser } from './ai/documentSummariser.ts';

const sourceFiles = ['./Test techniques.pptx', './test_data/11B1.pptx'];
const parsedMarkdownFiles = ['./Test techniques.md', './test_data/11B1.md'];
const finalStudyGuide = 'study-guide.html';

const parsedMarkdown = await DocumentParser.parseDocument(sourceFiles);
await DocumentParser.saveDocument(parsedMarkdown, parsedMarkdownFiles);

await DocumentSummariser.summariseDocument(
  parsedMarkdownFiles,
  finalStudyGuide,
);
