import fs from 'node:fs';
import OpenAI from 'openai';

export class AI {
  private static client = new OpenAI({
    maxRetries: 3,
    timeout: 240_000,
  });

  public static aiModel = 'gpt-6.2-sol';

  public static async prompt(
    path: string | string[],
    userPrompt: string,
    instructions?: string,
  ): Promise<string> {
    let paths: string[];

    if (Array.isArray(path)) {
      paths = path;
    } else {
      paths = [path];
    }

    const content: any[] = [];

    for (const filePath of paths) {
      const file = await this.client.files.create({
        file: fs.createReadStream(filePath),
        purpose: 'user_data',
      });

      content.push({
        type: 'input_file',
        file_id: file.id,
      });
    }

    content.push({
      type: 'input_text',
      text: userPrompt,
    });

    const response = await this.client.responses.create({
      model: this.aiModel,
      instructions,
      input: [
        {
          role: 'user',
          content,
        },
      ],
    });

    if (!response.output_text) {
      console.log('ERROR: AI response missing output_text');
    }

    return response.output_text;
  }
}
