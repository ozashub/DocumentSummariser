import fs from 'node:fs';
import { AI } from './openAI.js';
import {
  documentSummarisationInstructions,
  documentSummarisationPrompt,
} from './prompt.js';
import { StudyGuide } from '../rendering/componentTypes.ts';
import { Render } from '../rendering/render.ts';

export class DocumentSummariser {
  public static saveToHTML(html: string, path: string): void {
    fs.writeFileSync(path, html, 'utf-8');
    console.log(`Successfully saved to HTML. Output: ${path}`);
  }

  public static async summariseDocument(
    inputPath: string,
    outputPath: string,
  ): Promise<void> {
    if (!fs.existsSync(inputPath)) {
      console.log(`Parsed input file not found: ${inputPath}`);
      return;
    }
    console.log(`Sending parsed document to: ${AI.aiModel}`);
    const output = await AI.prompt(
      inputPath,
      documentSummarisationPrompt,
      documentSummarisationInstructions,
    );

    if (!output) {
      console.error('Output missing; Function summariseDocument');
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
