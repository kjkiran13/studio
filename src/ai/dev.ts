import { config } from 'dotenv';
config();

import '@/ai/flows/crop-recommendation.ts';
import '@/ai/flows/yield-prediction.ts';
import '@/ai/flows/pest-and-disease-detection.ts';
import '@/ai/flows/ai-assistant-tool.ts';