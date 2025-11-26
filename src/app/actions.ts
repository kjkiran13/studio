'use server';

import { z } from 'zod';
import { recommendCrops } from '@/ai/flows/crop-recommendation';
import { detectPestAndDisease } from '@/ai/flows/pest-and-disease-detection';
import { predictCropYield } from '@/ai/flows/yield-prediction';
import { getCropManagementAdvice } from '@/ai/flows/ai-assistant-tool';

type FormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  data?: any;
};

const cropRecommendationSchema = z.object({
  location: z.string().min(1, 'Location is required.'),
  soilData: z.string().min(1, 'Soil data is required.'),
  climateConditions: z.string().min(1, 'Climate conditions are required.'),
  marketDemand: z.string().min(1, 'Market demand is required.'),
});

export async function handleCropRecommendation(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = cropRecommendationSchema.safeParse({
    location: formData.get('location'),
    soilData: formData.get('soilData'),
    climateConditions: formData.get('climateConditions'),
    marketDemand: formData.get('marketDemand'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid form data. Please fill all fields.',
    };
  }

  try {
    const result = await recommendCrops(validatedFields.data);
    return { status: 'success', message: 'Recommendation generated.', data: result };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: 'An AI error occurred. Please try again.' };
  }
}

export async function handlePestDetection(prevState: FormState, formData: FormData): Promise<FormState> {
  const photoDataUri = formData.get('photoDataUri') as string;

  if (!photoDataUri) {
    return { status: 'error', message: 'Image data is missing.' };
  }

  try {
    const result = await detectPestAndDisease({ photoDataUri });
    return { status: 'success', message: 'Detection complete.', data: result };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: 'An AI error occurred. Please try again.' };
  }
}


const yieldPredictionSchema = z.object({
  cropType: z.string().min(1, 'Crop type is required.'),
  historicalData: z.string().min(1, 'Historical data is required.'),
  currentConditions: z.string().min(1, 'Current conditions are required.'),
});

export async function handleYieldPrediction(prevState: FormState, formData: FormData): Promise<FormState> {
   const validatedFields = yieldPredictionSchema.safeParse({
    cropType: formData.get('cropType'),
    historicalData: formData.get('historicalData'),
    currentConditions: formData.get('currentConditions'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid form data. Please fill all fields.',
    };
  }
  
  try {
    const result = await predictCropYield(validatedFields.data);
    return { status: 'success', message: 'Prediction generated.', data: result };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: 'An AI error occurred. Please try again.' };
  }
}

const aiAssistantSchema = z.object({
  farmData: z.string().min(1, 'Farm data is required.'),
  aiAnalysis: z.string().min(1, 'AI analysis summary is required.'),
  specificQuestion: z.string().optional(),
});

export async function handleAiAssistant(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = aiAssistantSchema.safeParse({
    farmData: formData.get('farmData'),
    aiAnalysis: formData.get('aiAnalysis'),
    specificQuestion: formData.get('specificQuestion'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Invalid form data. Please fill all fields.',
    };
  }
  
  try {
    const result = await getCropManagementAdvice(validatedFields.data);
    return { status: 'success', message: 'Advice generated.', data: result };
  } catch (error) {
    console.error(error);
    return { status: 'error', message: 'An AI error occurred. Please try again.' };
  }
}
