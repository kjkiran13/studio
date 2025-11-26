'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleCropRecommendation } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Leaf } from 'lucide-react';

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Generating...' : 'Get Recommendation'}
    </Button>
  );
}

export function CropRecommendationForm() {
  const [state, formAction] = useActionState(handleCropRecommendation, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'error' && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Crop Recommendation</CardTitle>
            <CardDescription>Fill in the details to get AI-powered crop suggestions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="e.g., Central Valley, California" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="soilData">Soil Data</Label>
              <Textarea id="soilData" name="soilData" placeholder="e.g., pH 6.5, loamy soil, high nitrogen" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="climateConditions">Climate Conditions</Label>
              <Textarea id="climateConditions" name="climateConditions" placeholder="e.g., Avg temp 25°C, 500mm annual rainfall" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marketDemand">Market Demand</Label>
              <Textarea id="marketDemand" name="marketDemand" placeholder="e.g., High demand for organic tomatoes, stable price for corn" required />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {state.status === 'success' && state.data && (
        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Based on the provided data, here are the suggested crops.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Recommended Crops</h3>
              <ul className="flex flex-wrap gap-2">
                {state.data.recommendedCrops.map((crop: string) => (
                  <li key={crop} className="flex items-center gap-2 bg-background border rounded-full px-3 py-1 text-sm">
                    <Leaf className="size-4 text-primary" />
                    {crop}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Reasoning</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.data.reasoning}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
