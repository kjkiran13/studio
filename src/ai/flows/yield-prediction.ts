// Implemented a Genkit flow to predict crop yield based on historical data and current conditions.

'use server';

/**
 * @fileOverview Predicts crop yield based on historical data and current conditions.
 *
 * - predictCropYield - A function that handles the crop yield prediction process.
 * - PredictCropYieldInput - The input type for the predictCropYield function.
 * - PredictCropYieldOutput - The return type for the predictCropYield function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCropYieldInputSchema = z.object({
  cropType: z.string().describe('The type of crop.'),
  historicalData: z.string().describe('Historical yield data for the crop.'),
  currentConditions: z.string().describe('Current growing conditions, including weather and soil data.'),
});
export type PredictCropYieldInput = z.infer<typeof PredictCropYieldInputSchema>;

const PredictCropYieldOutputSchema = z.object({
  predictedYield: z
    .number()
    .describe('The predicted crop yield in appropriate units (e.g., tons per hectare).'),
  confidenceInterval: z
    .string()
    .describe('A description of the confidence interval for the prediction.'),
  factorsInfluencingYield: z
    .string()
    .describe('Key factors influencing the predicted yield (e.g., weather patterns, soil quality).'),
});
export type PredictCropYieldOutput = z.infer<typeof PredictCropYieldOutputSchema>;

export async function predictCropYield(input: PredictCropYieldInput): Promise<PredictCropYieldOutput> {
  return predictCropYieldFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCropYieldPrompt',
  input: {schema: PredictCropYieldInputSchema},
  output: {schema: PredictCropYieldOutputSchema},
  prompt: `You are an expert in agricultural yield prediction.
  Based on the historical data and current conditions provided, predict the crop yield.

  Crop Type: {{{cropType}}}
  Historical Data: {{{historicalData}}}
  Current Conditions: {{{currentConditions}}}

  Provide the predicted yield, a confidence interval for the prediction, and the key factors influencing the yield.
  `,
});

const predictCropYieldFlow = ai.defineFlow(
  {
    name: 'predictCropYieldFlow',
    inputSchema: PredictCropYieldInputSchema,
    outputSchema: PredictCropYieldOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
