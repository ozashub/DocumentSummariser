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

    console.log(`Sending ${paths.length} parsed document(s) to: ${AI.aiModel}`);
    const output = await AI.prompt(
      paths,
      documentSummarisationPrompt,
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
