import { CropRecommendationForm } from './form';

export default function CropRecommendationPage() {
  return (
    <div>
      <p className="mb-6 text-muted-foreground">
        Suggest optimal crops for a given location based on soil data, climate conditions, and market demand using AI.
      </p>
      <CropRecommendationForm />
    </div>
  );
}
