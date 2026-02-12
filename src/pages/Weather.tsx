import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye } from 'lucide-react';

export default function Weather() {
  const weatherData = [
    { region: 'Samarqand', temp: 18, humidity: 65, wind: 12, condition: 'Quyoshli' },
    { region: 'Buxoro', temp: 22, humidity: 45, wind: 8, condition: 'Bulutli' },
    { region: 'Qashqadaryo', temp: 20, humidity: 55, wind: 10, condition: 'Quyoshli' },
    { region: 'Surxondaryo', temp: 24, humidity: 50, wind: 15, condition: 'Yomg\'irli' },
  ];

  return (
    <Layout title="Ob-havo">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Hududlar bo'yicha ob-havo ma'lumotlari</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {weatherData.map((weather) => (
                <Card key={weather.region} className="bg-gradient-to-br from-blue-50 to-cyan-50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">{weather.region}</h3>
                      {weather.condition === 'Quyoshli' ? (
                        <Sun className="w-8 h-8 text-yellow-500" />
                      ) : weather.condition === 'Bulutli' ? (
                        <Cloud className="w-8 h-8 text-gray-500" />
                      ) : (
                        <CloudRain className="w-8 h-8 text-blue-500" />
                      )}
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold">{weather.temp}°C</span>
                        <span className="text-sm text-gray-600">{weather.condition}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Droplets className="w-4 h-4" />
                        <span>Namlik: {weather.humidity}%</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Wind className="w-4 h-4" />
                        <span>Shamol: {weather.wind} km/s</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}