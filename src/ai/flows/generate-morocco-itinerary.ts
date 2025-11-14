'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized Morocco travel itineraries.
 *
 * The flow takes user interests, budget, and duration as input and returns a travel itinerary.
 * It uses a tool to fetch relevant information about Moroccan destinations.
 *
 * @exported
 * - `generateMoroccoItinerary`: The main function to trigger the itinerary generation flow.
 * - `GenerateMoroccoItineraryInput`: The input type for the `generateMoroccoItinerary` function.
 * - `GenerateMoroccoItineraryOutput`: The output type for the `generateMoroccoItinerary` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMoroccoItineraryInputSchema = z.object({
  interests: z
    .string()
    .describe(
      'Interests of the user, such as historical sites, nature, food, etc.'
    ),
  budget: z.string().describe('Budget of the user (e.g., low, medium, high)'),
  duration: z
    .number()
    .describe('Duration of stay in days')
    .min(1)
    .max(30),
});
export type GenerateMoroccoItineraryInput = z.infer<
  typeof GenerateMoroccoItineraryInputSchema
>;

const GenerateMoroccoItineraryOutputSchema = z.object({
  itinerary: z.string().describe('The generated travel itinerary for Morocco.'),
});
export type GenerateMoroccoItineraryOutput = z.infer<
  typeof GenerateMoroccoItineraryOutputSchema
>;

export async function generateMoroccoItinerary(
  input: GenerateMoroccoItineraryInput
): Promise<GenerateMoroccoItineraryOutput> {
  return generateMoroccoItineraryFlow(input);
}

const destinationInfoTool = ai.defineTool({
  name: 'getMoroccoDestinationInfo',
  description: 'Retrieves information about Moroccan destinations based on region.',
  inputSchema: z.object({
    region: z.string().describe('The region in Morocco to get information about.'),
  }),
  outputSchema: z.string(),
},
async (input) => {
  // Placeholder implementation for fetching destination information.
  // In a real application, this would integrate with a data source or API.
  return `Destination information for ${input.region} not available.`;
});

const generateMoroccoItineraryPrompt = ai.definePrompt({
  name: 'generateMoroccoItineraryPrompt',
  input: {schema: GenerateMoroccoItineraryInputSchema},
  output: {schema: GenerateMoroccoItineraryOutputSchema},
  tools: [destinationInfoTool],
  prompt: `You are a travel expert specializing in Morocco.
Generate a personalized travel itinerary for Morocco based on the user's interests, budget, and duration of stay.

Interests: {{{interests}}}
Budget: {{{budget}}}
Duration: {{{duration}}} days

Use the getMoroccoDestinationInfo tool to get information about different regions in Morocco to help guide suggestions.

Output the itinerary in a well-formatted and readable format.
`,
});

const generateMoroccoItineraryFlow = ai.defineFlow(
  {
    name: 'generateMoroccoItineraryFlow',
    inputSchema: GenerateMoroccoItineraryInputSchema,
    outputSchema: GenerateMoroccoItineraryOutputSchema,
  },
  async input => {
    const {output} = await generateMoroccoItineraryPrompt(input);
    return output!;
  }
);
