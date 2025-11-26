import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherCard } from '@/components/weather-card';
import { TasksCard } from '@/components/tasks-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'farm-landscape');

  return (
    <div className="flex flex-col gap-8">
      <div className="relative h-64 w-full overflow-hidden rounded-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-white p-4">
          <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
            Welcome to AgriAssist
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/90">
            Your AI-powered partner for modern agriculture. Get recommendations, detect issues, and manage your farm with ease.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <WeatherCard />
        </div>
        <div className="lg:col-span-2">
          <TasksCard />
        </div>
      </div>
    </div>
  );
}
