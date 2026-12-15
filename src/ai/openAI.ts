import OpenAI from 'openai';

export class AI {
  private static client = new OpenAI({
    maxRetries: 3,
    timeout: 240_000,
  });

  public static aiModel = 'gpt-6.2-sol';

  public static async prompt(
    userPrompt: string,
    instructions?: string,
  ): Promise<string> {
    const response = await this.client.responses.create({
      model: this.aiModel,
      instructions,
      input: userPrompt,
    });

    if (!response.output_text) {
      console.log('ERROR: AI response missing output_text');
    }

    return response.output_text;
  }
}
