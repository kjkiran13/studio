import { YieldPredictionForm } from './form';

export default function YieldPredictionPage() {
  return (
    <div>
      <p className="mb-6 text-muted-foreground">
        Predict crop yield based on historical data, current growing conditions, and AI models.
      </p>
      <YieldPredictionForm />
    </div>
  );
}
