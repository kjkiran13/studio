'use server';

/**
 * @fileOverview This file defines the AI assistant tool flow for providing personalized crop management advice.
 *
 * It includes:
 * - `getCropManagementAdvice`: A function that takes farmer's data and AI analysis to provide personalized advice.
 * - `CropManagementInput`: The input type for the `getCropManagementAdvice` function.
 * - `CropManagementOutput`: The output type for the `getCropManagementAdvice` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropManagementInputSchema = z.object({
  farmData: z.string().describe('A summary of the farm data, including soil composition, climate conditions, historical yields, and any relevant observations.'),
  aiAnalysis: z.string().describe('A summary of the AI analysis of the farm data, including pest and disease risks, yield predictions, and any other relevant insights.'),
  specificQuestion: z.string().optional().describe('Any specific questions the farmer has about crop management.'),
});

export type CropManagementInput = z.infer<typeof CropManagementInputSchema>;

const CropManagementOutputSchema = z.object({
  advice: z.string().describe('Personalized advice on crop management based on the farm data and AI analysis.'),
});

export type CropManagementOutput = z.infer<typeof CropManagementOutputSchema>;

export async function getCropManagementAdvice(input: CropManagementInput): Promise<CropManagementOutput> {
  return cropManagementAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropManagementAdvicePrompt',
  input: {schema: CropManagementInputSchema},
  output: {schema: CropManagementOutputSchema},
  prompt: `You are an expert agricultural advisor providing personalized crop management advice to farmers.

  Based on the following farm data and AI analysis, provide actionable advice to the farmer.

  Farm Data: {{{farmData}}}
  AI Analysis: {{{aiAnalysis}}}

  {{#if specificQuestion}}
  The farmer has a specific question: {{{specificQuestion}}}
  Please address this question in your advice.
  {{/if}}
  `,
});

const cropManagementAdviceFlow = ai.defineFlow(
  {
    name: 'cropManagementAdviceFlow',
    inputSchema: CropManagementInputSchema,
    outputSchema: CropManagementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
