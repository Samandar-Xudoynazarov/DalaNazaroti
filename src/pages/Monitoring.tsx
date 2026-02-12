import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { monitoringData } from '@/data/mockData';
import { Search, Eye, Calendar } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { useState } from 'react';
import { format } from 'date-fns';

export default function Monitoring() {
  const [date, setDate] = useState<Date>(new Date(2026, 0, 1));

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">✓ Topshirildi</Badge>;
      case 'pending':
        return <Badge variant="secondary">Kutilmoqda</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-500 hover:bg-blue-600">Jarayonda</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Layout title="Monitoring">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-600 mb-4">Jami 496 ta ma'lumot topildi.</p>
          
          <div className="flex flex-wrap gap-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Calendar className="w-4 h-4" />
                  {format(date, 'dd.MM.yyyy')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <CalendarComponent mode="single" selected={date} onSelect={(d) => d && setDate(d)} />
              </PopoverContent>
            </Popover>

            <Select defaultValue="all">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Inspektor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barchasi</SelectItem>
                <SelectItem value="inspector1">Sadinov Odil</SelectItem>
                <SelectItem value="inspector2">Eshdavlatov Javlon</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="barchasl">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Holati" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="barchasl">Barchasl</SelectItem>
                <SelectItem value="completed">Topshirildi</SelectItem>
                <SelectItem value="pending">Kutilmoqda</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all-region">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="O'simlik" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-region">Barchasi</SelectItem>
                <SelectItem value="wheat">Bug'doy</SelectItem>
                <SelectItem value="cotton">Paxta</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="dalola">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Dalolatnoma" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dalola">Barchasi</SelectItem>
                <SelectItem value="yes">Ha</SelectItem>
                <SelectItem value="no">Yo'q</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-emerald-50">
                <TableHead className="font-semibold">№</TableHead>
                <TableHead className="font-semibold">ID</TableHead>
                <TableHead className="font-semibold">Hisobot/Dalolatnoma</TableHead>
                <TableHead className="font-semibold">Fermer yo'jaligi nomi</TableHead>
                <TableHead className="font-semibold">INN raqami (JShShIR)</TableHead>
                <TableHead className="font-semibold">Qo'shilgan vaqti</TableHead>
                <TableHead className="font-semibold">Manzil</TableHead>
                <TableHead className="font-semibold">Inspektor</TableHead>
                <TableHead className="font-semibold">Holati</TableHead>
                <TableHead className="font-semibold">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monitoringData.map((item, index) => (
                <TableRow key={item.id} className="hover:bg-gray-50">
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium text-emerald-600">{item.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="text-xs">Hisobot</Badge>
                      <span className="text-sm">Raqami: {item.reportNumber}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.farmerName}</TableCell>
                  <TableCell>{item.inn}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{item.date}</div>
                      <div className="text-gray-500">{item.time}</div>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-[200px]">{item.address}</TableCell>
                  <TableCell>{item.inspector}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Eye className="w-4 h-4 text-emerald-600" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}