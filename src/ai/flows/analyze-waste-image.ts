'use server';

/**
 * @fileOverview Analyzes an image of a waste site, categorizes waste types, and alerts nearby waste pickers.
 *
 * - analyzeWasteImage - A function that handles the image analysis and notification process.
 * - AnalyzeWasteImageInput - The input type for the analyzeWasteImage function.
 * - AnalyzeWasteImageOutput - The return type for the analyzeWasteImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeWasteImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a waste site, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  latitude: z.number().describe('The latitude of the waste site location.'),
  longitude: z.number().describe('The longitude of the waste site location.'),
});
export type AnalyzeWasteImageInput = z.infer<typeof AnalyzeWasteImageInputSchema>;

const AnalyzeWasteImageOutputSchema = z.object({
  wasteTypes: z
    .array(z.string())
    .describe('The types of waste identified in the image.'),
  alertMessage: z
    .string()
    .describe('A message to alert nearby waste pickers about the opportunity.'),
});
export type AnalyzeWasteImageOutput = z.infer<typeof AnalyzeWasteImageOutputSchema>;

export async function analyzeWasteImage(
  input: AnalyzeWasteImageInput
): Promise<AnalyzeWasteImageOutput> {
  return analyzeWasteImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeWasteImagePrompt',
  input: {schema: AnalyzeWasteImageInputSchema},
  output: {schema: AnalyzeWasteImageOutputSchema},
  prompt: `You are an AI assistant that analyzes images of waste sites and identifies the types of waste present. You also generate an alert message for nearby waste pickers.

Analyze the following image and identify the types of waste present:

Image: {{media url=photoDataUri}}

Location: Latitude: {{{latitude}}}, Longitude: {{{longitude}}}}

Based on the identified waste types and location, generate a concise and informative alert message for nearby waste pickers, including the waste types and location.

Waste Types (comma separated list): 
Alert Message:
`,
});

const analyzeWasteImageFlow = ai.defineFlow(
  {
    name: 'analyzeWasteImageFlow',
    inputSchema: AnalyzeWasteImageInputSchema,
    outputSchema: AnalyzeWasteImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
