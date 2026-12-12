import LlamaCloud from '@llamaindex/llama-cloud';
import fs from 'fs';
import path from 'path';
import { DEFAULT_PARSE_CONFIG } from './parseConfig.ts';

export class DocumentParser {
  private static client = new LlamaCloud();

  private static getFileName(filePath: string): string {
    return path.basename(filePath);
  }

  public static async parseDocument(
    filePath: string | string[],
    config = DEFAULT_PARSE_CONFIG,
  ): Promise<string | string[]> {
    if (Array.isArray(filePath)) {
      return Promise.all(
        filePath.map((item) => DocumentParser.uploadFile(item, config)),
      );
    }

    return DocumentParser.uploadFile(filePath, config);
  }

  private static async uploadFile(path: string, config = DEFAULT_PARSE_CONFIG) {
    const fileName = this.getFileName(path);
    const fileStream = fs.createReadStream(path);

    const uploadedFile = await this.client.files.create({
      file: fileStream,
      purpose: 'parse',
    });

    console.log(`Parsing ${fileName}...`);

    const response = await this.client.parsing.parse({
      file_id: uploadedFile.id,
      ...config,
    });

    if (!response.markdown_full) {
      console.log(`Document parsed empty: ${fileName}`);
      return '';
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

  public static async saveDocument(
    content: string | string[],
    outputPath: string | string[],
  ): Promise<void> {
    const contentIsArray = Array.isArray(content);
    const pathIsArray = Array.isArray(outputPath);

    if (contentIsArray && pathIsArray) {
      if (content.length !== outputPath.length) {
        console.error(
          'Content and outputPath arrays must have the same length.',
        );
        return;
      }

      await Promise.all(
        content.map((item, index) => {
          const targetPath = outputPath[index];
          if (targetPath === undefined) {
            console.error(`Missing outputPath at index ${index}.`);
            return Promise.resolve();
          }
          return DocumentParser.saveDocument(item, targetPath);
        }),
      );
      return;
    }

    if (contentIsArray || pathIsArray) {
      console.error(
        'Both content and outputPath must either be arrays or single strings.',
      );
      return;
    }

    console.log(`Writing file to ${outputPath}...`);
    await fs.promises.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.promises.writeFile(outputPath, content, 'utf-8');
  }
}
