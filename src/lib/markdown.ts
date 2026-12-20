import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';

// The processor has no per-render state, so it can be reused across requests.
const processorPromise = createSatteriMarkdownProcessor();

export async function renderMarkdown(content: string): Promise<string> {
  const processor = await processorPromise;
  const { code } = await processor.render(content);
  return code;
}
