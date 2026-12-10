import type { Parsing } from '@llamaindex/llama-cloud/resources/parsing.mjs';

export const DEFAULT_PARSE_CONFIG = {
  tier: 'agentic',
  version: 'latest',
  expand: ['markdown_full', 'metadata'],
  processing_options: {
    cost_optimizer: { enable: true },
    specialized_chart_parsing: 'agentic',
  },
  output_options: {
    watermark_handling: 'remove',
    markdown: {
      inline_images: true,
      tables: { merge_continued_tables: true },
    },
  },
  input_options: {
    presentation: { out_of_bounds_content: true },
  },
} satisfies Omit<Parsing.ParsingCreateParams, 'file_id'> & { expand: string[] }; // got this line
