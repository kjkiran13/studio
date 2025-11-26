'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handleAiAssistant } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Bot, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Thinking...' : 'Get Advice'}
    </Button>
  );
}

export function AiAssistantForm() {
  const [state, formAction] = useActionState(handleAiAssistant, initialState);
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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>AI Assistant</CardTitle>
            <CardDescription>Provide details about your farm and ask a question to get personalized advice.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="farmData">Farm Data Summary</Label>
              <Textarea id="farmData" name="farmData" placeholder="e.g., 50-acre farm, clay soil, avg temp 20°C, growing corn and soybeans." required rows={4} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="aiAnalysis">AI Analysis Summary</Label>
              <Textarea id="aiAnalysis" name="aiAnalysis" placeholder="e.g., High risk of corn borer infestation, predicted yield slightly below average." required rows={4} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specificQuestion">Specific Question (Optional)</Label>
              <Textarea id="specificQuestion" name="specificQuestion" placeholder="e.g., What's the best organic method to control corn borers?" rows={3} />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {state.status === 'success' && state.data && (
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <Avatar>
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
            <div className="bg-card rounded-lg p-4 w-full">
              <p className="font-semibold">Your Query</p>
              <p className="text-sm text-muted-foreground">Based on my farm data and your analysis, what should I do?</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
             <Avatar className="bg-primary text-primary-foreground">
              <AvatarFallback><Bot /></AvatarFallback>
            </Avatar>
            <div className="bg-primary/10 rounded-lg p-4 w-full">
              <p className="font-semibold text-primary">AgriAssist's Advice</p>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.data.advice}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
