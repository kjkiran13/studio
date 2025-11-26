import { PestDetectionForm } from './form';

export default function PestDetectionPage() {
  return (
    <div>
      <p className="mb-6 text-muted-foreground">
        Use image recognition to identify potential pests and diseases from uploaded images of crops and get treatment options.
      </p>
      <PestDetectionForm />
    </div>
  );
}
