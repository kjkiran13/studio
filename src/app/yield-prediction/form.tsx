'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleYieldPrediction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Predicting...' : 'Predict Yield'}
    </Button>
  );
}

export function YieldPredictionForm() {
  const [state, formAction] = useActionState(handleYieldPrediction, initialState);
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

  const chartData = state.data ? [{ name: 'Yield', value: state.data.predictedYield }] : [];
  const chartConfig = {
    value: {
      label: 'Yield',
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Yield Prediction</CardTitle>
            <CardDescription>Fill in the details to get an AI-powered yield forecast.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cropType">Crop Type</Label>
              <Input id="cropType" name="cropType" placeholder="e.g., Corn" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="historicalData">Historical Data</Label>
              <Textarea id="historicalData" name="historicalData" placeholder="e.g., Last 5 years yield: 8, 8.5, 7.8, 9, 8.2 tons/ha" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentConditions">Current Conditions</Label>
              <Textarea id="currentConditions" name="currentConditions" placeholder="e.g., Good rainfall this season, soil moisture is high" required />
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
            <CardTitle>Yield Prediction Result</CardTitle>
            <CardDescription>The model predicts a yield of <span className="font-bold text-primary">{state.data.predictedYield} tons/ha</span>.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ChartContainer config={chartConfig} className="w-full h-48">
              <BarChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis unit=" t/ha" />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={4} />
              </BarChart>
            </ChartContainer>

            <div>
              <h3 className="font-semibold mb-2">Confidence Interval</h3>
              <p className="text-sm text-muted-foreground">{state.data.confidenceInterval}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Influencing Factors</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.data.factorsInfluencingYield}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
