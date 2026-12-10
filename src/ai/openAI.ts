import fs from 'node:fs';
import OpenAI from 'openai';

export class AI {
  private static client = new OpenAI({
    maxRetries: 3,
    timeout: 240_000,
  });

  public static aiModel = 'gpt-6.2-sol';

  public static async prompt(
    path: string,
    userPrompt: string,
    instructions?: string,
  ): Promise<string> {
    const file = await this.client.files.create({
      file: fs.createReadStream(path),
      purpose: 'user_data',
    });

    const response = await this.client.responses.create({
      model: this.aiModel,
      instructions,
      input: [
        {
          role: 'user',
          content: [
            {
              type: 'input_file',
              file_id: file.id,
            },
            {
              type: 'input_text',
              text: userPrompt,
            },
          ],
        },
      ],
    });

    if (!response.output_text) {
      console.log('ERROR: AI response missing output_text');
    }

    return response.output_text;
  }
}
