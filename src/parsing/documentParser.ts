import LlamaCloud from '@llamaindex/llama-cloud';
import fs from 'fs';
import { DEFAULT_PARSE_CONFIG } from './parseConfig.ts';

export class DocumentParser {
  private static client = new LlamaCloud();

  public static async parseDocument(
    path: string,
    config = DEFAULT_PARSE_CONFIG,
  ): Promise<string> {
    function getFileName(filePath: string): string {
      // Splits by both forward slashes (/) and backslashes (\) for Windows/Mac/Web compatibility
      return filePath.split(/[/\\]/).pop() ?? '';
    }

    const fileStream = fs.createReadStream(path);

    console.log(`File stream created: ${JSON.stringify(fileStream)}\n`);

    const uploadedFile = await this.client.files.create({
      file: fileStream,
      purpose: 'parse',
    });

    console.log(`Parsing ${getFileName(path)}...`);

    const response = await this.client.parsing.parse({
      file_id: uploadedFile.id,
      ...config,
    });

    if (!response.markdown_full) {
      throw new Error('Document parsed empty.');
    }

    const extraNotes: string[] = [];
    const metadataPages = response.metadata?.pages ?? [];

    for (const page of metadataPages) {
      if (page.speaker_notes) {
        extraNotes.push(
          `Slide ${page.page_number} Notes: ${page.speaker_notes}`,
        );
      }
    }

    if (extraNotes.length !== 0) {
      return `${response.markdown_full}\n\n---\n\n## Speaker Notes\n\n${extraNotes.join('\n\n')}`;
    }

    return response.markdown_full;
  }

  public static saveDocument(content: string, outputPath: string): void {
    console.log('Writing file...');
    fs.writeFileSync(outputPath, content, 'utf-8');
  }
}
