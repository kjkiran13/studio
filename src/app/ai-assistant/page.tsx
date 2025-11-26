import { AiAssistantForm } from './form';

export default function AiAssistantPage() {
  return (
    <div>
      <p className="mb-6 text-muted-foreground">
        Get personalized advice on crop management from our AI assistant based on your farm's data.
      </p>
      <AiAssistantForm />
    </div>
  );
}
