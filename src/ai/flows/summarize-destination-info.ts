'use server';

/**
 * @fileOverview Summarizes key information about a destination using GenAI.
 *
 * - summarizeDestinationInfo - A function that summarizes destination information.
 * - SummarizeDestinationInfoInput - The input type for the summarizeDestinationInfo function.
 * - SummarizeDestinationInfoOutput - The return type for the summarizeDestinationInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDestinationInfoInputSchema = z.object({
  destinationName: z.string().describe('The name of the destination to summarize.'),
  destinationDetails: z.string().describe('Detailed information about the destination.'),
});
export type SummarizeDestinationInfoInput = z.infer<typeof SummarizeDestinationInfoInputSchema>;

const SummarizeDestinationInfoOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the destination, including its history, attractions, and culture.'),
});
export type SummarizeDestinationInfoOutput = z.infer<typeof SummarizeDestinationInfoOutputSchema>;

export async function summarizeDestinationInfo(input: SummarizeDestinationInfoInput): Promise<SummarizeDestinationInfoOutput> {
  return summarizeDestinationInfoFlow(input);
}

const summarizeDestinationInfoPrompt = ai.definePrompt({
  name: 'summarizeDestinationInfoPrompt',
  input: {schema: SummarizeDestinationInfoInputSchema},
  output: {schema: SummarizeDestinationInfoOutputSchema},
  prompt: `Summarize the following information about {{destinationName}}. Include information about its history, attractions, and culture.\n\n{{destinationDetails}}`,
});

const summarizeDestinationInfoFlow = ai.defineFlow(
  {
    name: 'summarizeDestinationInfoFlow',
    inputSchema: SummarizeDestinationInfoInputSchema,
    outputSchema: SummarizeDestinationInfoOutputSchema,
  },
  async input => {
    const {output} = await summarizeDestinationInfoPrompt(input);
    return output!;
  }
);
