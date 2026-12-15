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
    markdown: string | string[],
  ): Promise<string> {
    const source = Array.isArray(markdown)
      ? markdown.join('\n\n---\n\n')
      : markdown;

    console.log(`Sending parsed document(s) to: ${AI.aiModel}`);
    const output = await AI.prompt(
      `# SOURCE DOCUMENTS\n\n${source}\n\n${documentSummarisationPrompt}`,
      documentSummarisationInstructions,
    );

    if (!output) {
      console.log('Output missing; Function summariseDocument');
      return '';
    }

    const cleanJson = output
      .replace(/^```json\s*/i, '')
      .replace(/```\s*$/, '')
      .trim();

    return Render.renderStudyGuide(JSON.parse(cleanJson) as StudyGuide);
  }
}
