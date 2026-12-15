import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import fs from 'node:fs';
import path from 'node:path';

export class CLI {
  private static cleanPath(rawPath: string): string {
    const cleaned = rawPath.trim().replace(/^['"]|['"]$/g, '');
    return path.resolve(cleaned);
  }

  public static async getFiles(): Promise<string | string[] | null> {
    const rl = readline.createInterface({ input, output });
    const files: string[] = [];

    console.log(
      'Drag and drop files here (press Enter on empty line when done):',
    );

    try {
      while (true) {
        const answer = await rl.question('> ');

        if (answer.trim() === '') {
          break;
        }

        const rawPaths = answer.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g) ?? [];

        for (const rawPath of rawPaths) {
          const filePath = this.cleanPath(rawPath);

          if (fs.existsSync(filePath)) {
            files.push(filePath);
            console.log(`Added: ${filePath}`);
          } else {
            console.log(`Not found: ${filePath}`);
          }
        }
      }
    } finally {
      rl.close();
    }

    if (files.length === 0) {
      return null;
    }

    if (files.length === 1) {
      return files[0]!;
    }

    return files;
  }
}
