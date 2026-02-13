import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Inspector } from '@/types';
import { MapPin, TrendingUp } from 'lucide-react';

interface InspectorCardProps {
  inspector: Inspector;
}

export default function InspectorCard({ inspector }: InspectorCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${
            inspector.percentage >= 2 ? 'bg-red-500' : 'bg-orange-500'
          }`}>
            {inspector.percentage}%
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-3">{inspector.name}</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span>Jami maydon</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">{inspector.totalArea.toFixed(2)} ga</p>
              </div>
              
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <TrendingUp className="w-4 h-4 text-red-500" />
                  <span>Tekshirilgan maydon</span>
                </div>
                <p className="text-lg font-semibold text-gray-900">{inspector.inspectedArea.toFixed(2)} ga</p>
              </div>
            </div>
            
            <Button variant="outline" className="w-full border-grey-500">
              Batafsil ma'lumot
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}