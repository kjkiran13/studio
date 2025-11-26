'use server';

/**
 * @fileOverview Recommends optimal crops for a given location based on soil data, climate conditions, and market demand.
 *
 * - recommendCrops - A function that handles the crop recommendation process.
 * - CropRecommendationInput - The input type for the recommendCrops function.
 * - CropRecommendationOutput - The return type for the recommendCrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  soilData: z.string().describe('Detailed data about the soil composition, including pH levels, nutrient content (nitrogen, phosphorus, potassium), and organic matter content.'),
  climateConditions: z.string().describe('Information about the climate, including average temperature, rainfall, sunlight hours, and seasonal variations.'),
  marketDemand: z.string().describe('Data on current market demand for various crops, including pricing trends, consumer preferences, and potential buyers.'),
  location: z.string().describe('The geographical location for which crop recommendations are needed.'),
});

export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

const CropRecommendationOutputSchema = z.object({
  recommendedCrops: z.array(z.string()).describe('A list of crop names recommended for the given location and conditions.'),
  reasoning: z.string().describe('A detailed explanation of why each crop was recommended, considering soil data, climate conditions, and market demand.'),
});

export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

export async function recommendCrops(input: CropRecommendationInput): Promise<CropRecommendationOutput> {
  return recommendCropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the provided soil data, climate conditions, and market demand for the given location, recommend the most suitable crops to maximize yield and profits.

Location: {{{location}}}

Soil Data: {{{soilData}}}

Climate Conditions: {{{climateConditions}}}

Market Demand: {{{marketDemand}}}

Consider all factors and provide a list of recommended crops along with a detailed explanation for each recommendation.

Ensure that the recommended crops are well-suited for the location's soil composition, climate, and have a high market demand to ensure profitability.
`,
});

const recommendCropsFlow = ai.defineFlow(
  {
    name: 'recommendCropsFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
