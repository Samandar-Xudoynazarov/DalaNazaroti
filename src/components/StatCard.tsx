import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  percentage?: number;
  trend?: 'up' | 'down';
}

export default function StatCard({ title, value, subtitle, icon: Icon, percentage }: StatCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Icon className="w-6 h-6 text-emerald-600" />
            </div>
            {percentage !== undefined && (
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                percentage > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-600'
              }`}>
                {percentage}%
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}