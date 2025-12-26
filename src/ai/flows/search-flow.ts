'use server';
/**
 * @fileoverview A flow that performs a web search using an AI model.
 *
 * - search - A function that takes a query and returns search results.
 * - SearchInput - The input type for the search function.
 * - SearchOutput - The return type for the search function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchResultItemSchema = z.object({
  title: z.string().describe('The title of the search result.'),
  link: z.string().describe('The full URL of the search result.'),
  displayLink: z.string().describe('The display-friendly URL of the result (e.g., github.com).'),
  snippet: z.string().describe('A brief summary of the search result.'),
});

const SearchInputSchema = z.object({
  query: z.string(),
});
export type SearchInput = z.infer<typeof SearchInputSchema>;

const SearchOutputSchema = z.array(SearchResultItemSchema);
export type SearchOutput = z.infer<typeof SearchOutputSchema>;

export async function search(input: SearchInput): Promise<SearchOutput> {
  return searchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'searchPrompt',
  input: {schema: SearchInputSchema},
  output: {schema: SearchOutputSchema},
  prompt: `You are a web search engine. Given a user's query, you are to provide a list of 10 relevant search results. For each result, provide a title, a full link, a display link, and a snippet.

User Query: {{{query}}}`,
});

const searchFlow = ai.defineFlow(
  {
    name: 'searchFlow',
    inputSchema: SearchInputSchema,
    outputSchema: SearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output || [];
  }
);
