import OpenAI from 'openai';
import { performance } from 'node:perf_hooks';
import { Usage } from './usage.js';
import type { UsageSummary } from './usageTypes.js';

export class AI {
  private static client = new OpenAI({
    maxRetries: 3,
    timeout: 240_000,
  });

  public static aiModel = 'gpt-6.2-sol';

  public static async prompt(
    userPrompt: string,
    instructions?: string,
  ): Promise<{ text: string; usage: UsageSummary }> {
    const startedAt = performance.now();
    const pricingPromise = Usage.getPricingMarkdown().catch(() => {
      console.log('Cost estimate unavailable: pricing page unreachable.');
      return undefined;
    });

    const response = await this.client.responses.create({
      model: this.aiModel,
      instructions,
      input: userPrompt,
    });

    if (!response.output_text) {
      console.log('ERROR: AI response missing output_text');
    }

    const usage = response.usage;
    const pricing = await pricingPromise;
    let estimatedCostUsd: number | undefined;

    if (usage && pricing) {
      const cacheWrites = usage.input_tokens_details.cache_write_tokens_details;

      estimatedCostUsd = Usage.estimateApiCost(
        response.model,
        {
          inputTokens: usage.input_tokens,
          outputTokens: usage.output_tokens,
          cachedInputTokens: usage.input_tokens_details.cached_tokens,
          cacheWriteTokens: usage.input_tokens_details.cache_write_tokens,
          cacheWrite30mTokens: cacheWrites?.ttl_30m_tokens ?? 0,
          cacheWrite12hTokens: cacheWrites?.ttl_12h_tokens ?? 0,
        },
        pricing,
      );
    }

    return {
      text: response.output_text,
      usage: {
        totalTokens: usage?.total_tokens,
        durationMs: performance.now() - startedAt,
        ...(estimatedCostUsd === undefined ? {} : { estimatedCostUsd }),
      },
    };
  }
}
