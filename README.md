# StudyHelper

AI has been used for the JSON schema, prompt and the frontend design. The logic was created by yours truly.

StudyHelper is an optimised study helper for people with ADHD, short attention spans, or anyone who cannot be bothered to listen in lesson. It turns PDFs, PowerPoints, and other supported documents into a focused study guide. It extracts the document, sends the result to an AI model, and renders a dark, accessible HTML guide with explanations, questions, flashcards, comparisons, diagrams, dry runs, and revision tasks.

The guide is designed to help learners understand and remember material. It uses plain language, active recall, feedback, and realistic practice instead of producing a long rewritten document.

## Requirements

- Node.js 20 or newer
- An OpenAI API key
- A LlamaCloud API key

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   OPENAI_API_KEY=your_openai_key
   LLAMA_CLOUD_API_KEY=your_llamacloud_key
   ```

3. Place the document to summarise in `test_data/`.

## Run

The current entry point uses `test_data/11B1.pptx` by default.

```bash
npm start
```

The command creates:

- `output.md`, containing the parsed document
- `study-guide.html`, containing the rendered study guide

To use another document or output path, update the paths in `src/main.ts`.

## How it works

1. `DocumentParser` uploads the source document to LlamaCloud and extracts its text, tables, metadata, and speaker notes.
2. `DocumentSummariser` keeps the extracted text in `documentData` (file name to Markdown) and sends it to the configured OpenAI model as plain text.
3. The model returns a validated study-guide structure.
4. `Render` converts that structure into a responsive HTML document.

## Project structure

```text
src/
  ai/
    documentSummariser.ts
    openAI.ts
    prompt.ts
  parsing/
    documentParser.ts
    parseConfig.ts
  rendering/
    render.ts
    schema.ts
    uiComponents/
```

## Notes

- Generated HTML and parsed Markdown are ignored by Git.
- The source document is treated as untrusted content.
- The AI prompt asks for source-faithful explanations and records unclear or missing source information instead of guessing.
