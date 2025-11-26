'use server';
/**
 * @fileOverview Detects pests and diseases in crops from uploaded images.
 *
 * - detectPestAndDisease - A function that handles the pest and disease detection process.
 * - DetectPestAndDiseaseInput - The input type for the detectPestAndDisease function.
 * - DetectPestAndDiseaseOutput - The return type for the detectPestAndDisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectPestAndDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectPestAndDiseaseInput = z.infer<typeof DetectPestAndDiseaseInputSchema>;

const DetectPestAndDiseaseOutputSchema = z.object({
  identification: z.object({
    hasIssue: z.boolean().describe('Whether or not the crop has a pest or disease issue.'),
    pestOrDisease: z.string().describe('The name of the identified pest or disease, if any.'),
  }),
  treatment: z.string().describe('Possible treatment options for the identified pest or disease.'),
});
export type DetectPestAndDiseaseOutput = z.infer<typeof DetectPestAndDiseaseOutputSchema>;

export async function detectPestAndDisease(input: DetectPestAndDiseaseInput): Promise<DetectPestAndDiseaseOutput> {
  return detectPestAndDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPestAndDiseasePrompt',
  input: {schema: DetectPestAndDiseaseInputSchema},
  output: {schema: DetectPestAndDiseaseOutputSchema},
  prompt: `You are an expert agriculturalist specializing in identifying crop pests and diseases.

You will use the photo to identify any pests or diseases present on the crop. You will make a determination as to whether the plant has any issues or not, and what pest or disease is affecting it, and set the hasIssue and pestOrDisease output fields appropriately.

Based on the identified pest or disease, you will provide possible treatment options in the treatment field.

Use the following as the primary source of information about the crop.

Photo: {{media url=photoDataUri}}`,
});

const detectPestAndDiseaseFlow = ai.defineFlow(
  {
    name: 'detectPestAndDiseaseFlow',
    inputSchema: DetectPestAndDiseaseInputSchema,
    outputSchema: DetectPestAndDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
