'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { handlePestDetection } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEffect, useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertCircle, CheckCircle, Shield, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const initialState = {
  status: 'idle' as 'idle' | 'success' | 'error',
  message: '',
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Analyzing...' : 'Analyze Image'}
    </Button>
  );
}

export function PestDetectionForm() {
  const [state, formAction] = useActionState(handlePestDetection, initialState);
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [photoDataUri, setPhotoDataUri] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const defaultImage = PlaceHolderImages.find((img) => img.id === 'inspecting-leaf');

  useEffect(() => {
    if (state.status === 'error' && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setPhotoDataUri(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <form action={formAction}>
          <input type="hidden" name="photoDataUri" value={photoDataUri} />
          <CardHeader>
            <CardTitle>Pest & Disease Detection</CardTitle>
            <CardDescription>Upload a photo of a crop to identify issues.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="crop-image">Crop Image</Label>
              <Input id="crop-image" type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} className="hidden" />
              <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} className="w-full">
                <Upload className="mr-2" />
                Select Image
              </Button>
            </div>
            <div className="aspect-video w-full rounded-md border border-dashed flex items-center justify-center bg-muted/50 overflow-hidden">
              <Image
                src={imagePreview || defaultImage?.imageUrl || ''}
                alt={imagePreview ? "Crop preview" : defaultImage?.description || "Placeholder"}
                width={600}
                height={400}
                className="object-contain"
                data-ai-hint={defaultImage?.imageHint}
              />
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
            <CardTitle>Analysis Result</CardTitle>
            <CardDescription>Here is the AI's analysis of the uploaded image.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                {state.data.identification.hasIssue ? <AlertCircle className="text-destructive" /> : <CheckCircle className="text-primary" />}
                Identification
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant={state.data.identification.hasIssue ? 'destructive' : 'default'}>
                  {state.data.identification.hasIssue ? 'Issue Detected' : 'Healthy'}
                </Badge>
              </div>
              {state.data.identification.hasIssue && (
                <p className="text-sm text-muted-foreground mt-2">
                  Identified Issue: <span className="font-medium text-foreground">{state.data.identification.pestOrDisease}</span>
                </p>
              )}
            </div>
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Shield className="text-primary" />
                Treatment Suggestions
              </h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{state.data.treatment}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
