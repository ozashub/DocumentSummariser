import fs from 'node:fs';
import { basename } from 'node:path';
import { AI } from './openAI.js';
import {
  documentSummarisationInstructions,
  documentSummarisationPrompt,
} from './prompt.js';
import { StudyGuide } from '../rendering/componentTypes.ts';
import { Render } from '../rendering/render.ts';

export class DocumentSummariser {
  // Parsed markdown keyed by file name; this object is what the AI receives.
  public static documentData: Record<string, string> = {};

  private static loadDocuments(paths: string[]): void {
    this.documentData = {};

    for (const filePath of paths) {
      const name = basename(filePath);
      const key = name in this.documentData ? filePath : name;
      this.documentData[key] = fs.readFileSync(filePath, 'utf-8');
    }
  }

  public static saveToHTML(html: string, path: string): void {
    fs.writeFileSync(path, html, 'utf-8');
    console.log(`Successfully saved to HTML. Output: ${path}`);
  }

  public static async summariseDocument(
    inputPath: string | string[],
    outputPath: string,
  ): Promise<void> {
    let paths: string[];

    if (Array.isArray(inputPath)) {
      paths = inputPath;
    } else {
      paths = [inputPath];
    }

    for (const path of paths) {
      if (!fs.existsSync(path)) {
        console.log(`Parsed input file not found: ${path}`);
        return;
      }
    }

    this.loadDocuments(paths);

    console.log(`Sending ${paths.length} parsed document(s) to: ${AI.aiModel}`);
    const output = await AI.prompt(
      `# SOURCE DOCUMENTS\n\n${JSON.stringify(this.documentData, null, 2)}\n\n${documentSummarisationPrompt}`,
      documentSummarisationInstructions,
    );

    if (!output) {
      console.log('Output missing; Function summariseDocument');
      return;
    }

    const cleanJson = output
      .replace(/^```json\s*/i, '')
      .replace(/```\s*$/, '')
      .trim();

    const parsed = JSON.parse(cleanJson) as StudyGuide;

    const html = Render.renderStudyGuide(parsed);

    this.saveToHTML(html, outputPath);
  }
}
