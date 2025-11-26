import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CloudRain, Droplets, MapPin, Thermometer } from 'lucide-react';

export function WeatherCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weather Monitor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-muted-foreground" />
              <span className="font-medium">Green Valley Farm</span>
            </div>
            <span className="text-sm text-muted-foreground">Now</span>
          </div>
          <div className="flex items-start justify-between">
             <div className="text-5xl font-bold">24°C</div>
             <CloudRain className="size-12 text-primary" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Thermometer className="size-5 text-muted-foreground" />
              <span>Feels like: 26°C</span>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="size-5 text-muted-foreground" />
              <span>Humidity: 78%</span>
            </div>
          </div>
           <p className="text-sm text-muted-foreground">
            Forecast: Light showers expected in the afternoon.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
