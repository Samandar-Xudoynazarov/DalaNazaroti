import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import InspectorCard from '@/components/InspectorCard';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { statistics, inspectors } from '@/data/mockData';
import { Layers, CheckCircle2, Activity, CalendarIcon, Banana } from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';

export default function Dashboard() {
  const [startDate, setStartDate] = useState<Date>(new Date(2026, 0, 1));
  const [endDate, setEndDate] = useState<Date>(new Date(2026, 0, 28));

  return (
    <Layout title="Statistika">
      <div 
        className="min-h-[calc(100vh-8rem)] rounded-lg p-6"
        style={{
          backgroundImage: 'url(https://mgx-backend-cdn.metadl.com/generate/images/967333/2026-02-12/5d4efc59-2c1d-43e9-adc8-b93a4e5de8db.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Paxtachi tumani kesimida monitoringlar hisobi (KPI)</span>
            </div>
            
            <div className="flex items-center gap-2 ml-auto">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    {format(startDate, 'dd.MM.yyyy')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={startDate} onSelect={(date) => date && setStartDate(date)} />
                </PopoverContent>
              </Popover>
              
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    {format(endDate, 'dd.MM.yyyy')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={endDate} onSelect={(date) => date && setEndDate(date)} />
                </PopoverContent>
              </Popover>
              
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Barchasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barchasi</SelectItem>
                  <SelectItem value="region1">Samarqand</SelectItem>
                  <SelectItem value="region2">Buxoro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <StatCard
            title="Jami maydon"
            value={`${statistics.totalArea.toFixed(2)} ga`}
            subtitle={`Maydonlar soni: 5 180 ta`}
            icon={Layers}
            percentage={11}
          />
          
          <StatCard
            title="Tekshirilgan maydon"
            value={`${statistics.inspectedArea.toFixed(2)} ga`}
            subtitle={`Maydonlar soni: 458 ta`}
            icon={Banana}
            percentage={11}
          />
          
          <StatCard
            title="Jami monitoring"
            value={`${statistics.totalMonitoring.toLocaleString()} ta`}
            subtitle={`Maydonlar soni: 496 ta`}
            icon={Activity}
          />
        </div>

        {/* Inspector Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {inspectors.map((inspector) => (
            <InspectorCard key={inspector.id} inspector={inspector} />
          ))}
        </div>
      </div>
    </Layout>
  );
}