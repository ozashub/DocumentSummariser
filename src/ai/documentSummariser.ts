import fs from 'node:fs';
import { AI } from './openAI.js';
import {
  documentSummarisationInstructions,
  documentSummarisationPrompt,
} from './prompt.js';

export class DocumentSummariser {
  public static saveToHTML(text: string, path: string): void {
    const stripped = text
      .replace(/^```html\s*/i, '')
      .replace(/```\s*$/, '')
      .trim();

    fs.writeFileSync(path, stripped, 'utf-8');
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

    this.saveToHTML(output, outputPath);
  }
}
