import { DiagramIcons } from './diagram/icons.ts';

export const outputJson = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://example.invalid/schemas/study-guide-v1.json',
  title: 'StudyGuide',
  description:
    'Structured learning content consumed by the TypeScript HTML renderer.',
  type: 'object',
  additionalProperties: false,
  required: [
    'schemaVersion',
    'title',
    'subtitle',
    'overview',
    'learningObjectives',
    'sections',
    'finalChallenge',
    'glossary',
    'revisionPlan',
    'sourceLimitations',
  ],
  properties: {
    schemaVersion: { type: 'integer', const: 1 },
    title: { type: 'string' },
    subtitle: { type: 'string' },
    overview: { type: 'string' },
    learningObjectives: { type: 'array', items: { type: 'string' } },
    sections: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['title', 'purpose', 'components'],
        properties: {
          title: { type: 'string' },
          purpose: { type: 'string' },
          components: {
            type: 'array',
            items: {
              oneOf: [
                { $ref: '#/$defs/text' },
                { $ref: '#/$defs/callout' },
                { $ref: '#/$defs/question' },
                { $ref: '#/$defs/flashcard' },
                { $ref: '#/$defs/dryRun' },
                { $ref: '#/$defs/comparison' },
                { $ref: '#/$defs/diagram' },
                { $ref: '#/$defs/match' },
              ],
            },
          },
        },
      },
    },
    finalChallenge: { anyOf: [{ $ref: '#/$defs/dryRun' }, { type: 'null' }] },
    glossary: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['term', 'definition'],
        properties: {
          term: { type: 'string' },
          definition: { type: 'string' },
        },
      },
    },
    revisionPlan: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['checkpoint', 'task'],
        properties: {
          checkpoint: { type: 'string' },
          task: { type: 'string' },
        },
      },
    },
    sourceLimitations: { type: 'array', items: { type: 'string' } },
  },
  $defs: {
    text: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'content'],
      properties: { type: { const: 'text' }, content: { type: 'string' } },
    },
    callout: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'variant', 'title', 'content'],
      properties: {
        type: { const: 'callout' },
        variant: {
          enum: ['key_idea', 'warning', 'misconception', 'tip', 'context'],
        },
        title: { type: 'string' },
        content: { type: 'string' },
      },
    },
    question: {
      type: 'object',
      additionalProperties: false,
      required: [
        'type',
        'mode',
        'prompt',
        'expectedAnswer',
        'explanation',
        'hints',
      ],
      properties: {
        type: { const: 'question' },
        mode: {
          enum: [
            'recall',
            'explain',
            'predict',
            'apply',
            'diagnose',
            'compare',
            'spot_error',
          ],
        },
        prompt: { type: 'string' },
        expectedAnswer: { type: 'string' },
        explanation: { type: 'string' },
        hints: { type: 'array', items: { type: 'string' } },
      },
    },
    flashcard: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'front', 'back', 'explanation'],
      properties: {
        type: { const: 'flashcard' },
        front: { type: 'string' },
        back: { type: 'string' },
        explanation: { type: 'string' },
      },
    },
    dryRun: {
      type: 'object',
      additionalProperties: false,
      required: [
        'type',
        'title',
        'scenario',
        'task',
        'hints',
        'solution',
        'reasoning',
      ],
      properties: {
        type: { const: 'dry_run' },
        title: { type: 'string' },
        scenario: { type: 'string' },
        task: { type: 'string' },
        hints: { type: 'array', items: { type: 'string' } },
        solution: { type: 'string' },
        reasoning: { type: 'string' },
      },
    },
    comparison: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'title', 'items', 'takeaway'],
      properties: {
        type: { const: 'comparison' },
        title: { type: 'string' },
        items: {
          type: 'array',
          minItems: 2,
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['name', 'description'],
            properties: {
              name: { type: 'string' },
              description: { type: 'string' },
            },
          },
        },
        takeaway: { type: 'string' },
      },
    },
    diagram: {
      type: 'object',
      additionalProperties: false,
      required: [
        'type',
        'diagramType',
        'mode',
        'title',
        'description',
        'nodes',
        'connections',
      ],
      properties: {
        type: { const: 'diagram' },
        diagramType: {
          enum: [
            'flowchart',
            'timeline',
            'cycle',
            'hierarchy',
            'relationship',
            'cause_effect',
          ],
        },
        mode: { enum: ['static', 'steps', 'order'] },
        title: { type: 'string' },
        description: { type: 'string' },
        nodes: {
          type: 'array',
          minItems: 1,
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['id', 'label', 'detail', 'shape', 'icon', 'tone'],
            properties: {
              id: { type: 'string' },
              label: { type: 'string' },
              detail: { type: 'string' },
              shape: { enum: ['box', 'pill', 'circle', 'diamond'] },
              icon: { enum: ['none', ...DiagramIcons.names] },
              tone: { enum: ['neutral', 'key', 'warn', 'good'] },
            },
          },
        },
        connections: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['from', 'to', 'label'],
            properties: {
              from: { type: 'string' },
              to: { type: 'string' },
              label: { type: 'string' },
            },
          },
        },
      },
    },
    match: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'title', 'pairs'],
      properties: {
        type: { const: 'match' },
        title: { type: 'string' },
        pairs: {
          type: 'array',
          minItems: 2,
          maxItems: 6,
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['term', 'meaning'],
            properties: {
              term: { type: 'string' },
              meaning: { type: 'string' },
            },
          },
        },
      },
    },
  },
} as const;
