import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Bug, AlertTriangle, CheckCircle } from 'lucide-react';

export default function Pests() {
  const pestsData = [
    { id: 1, name: 'Paxta qurti', region: 'Samarqand', level: 'Yuqori', affected: 120, status: 'Faol' },
    { id: 2, name: 'Bug\'doy shirasi', region: 'Buxoro', level: 'O\'rta', affected: 85, status: 'Nazorat ostida' },
    { id: 3, name: 'Meva chivinlari', region: 'Qashqadaryo', level: 'Past', affected: 45, status: 'Nazorat ostida' },
    { id: 4, name: 'Kartoshka qo\'ng\'izi', region: 'Surxondaryo', level: 'O\'rta', affected: 95, status: 'Faol' },
  ];

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Yuqori':
        return <Badge className="bg-red-500 hover:bg-red-600">Yuqori</Badge>;
      case 'O\'rta':
        return <Badge className="bg-orange-500 hover:bg-orange-600">O'rta</Badge>;
      case 'Past':
        return <Badge className="bg-green-500 hover:bg-green-600">Past</Badge>;
      default:
        return <Badge>{level}</Badge>;
    }
  };

  return (
    <Layout title="Zararli Organizmlar">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami Zararkunandalar</CardTitle>
              <Bug className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground">Turli xil zararkunandalar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Faol Holatlar</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Choralar ko'rish kerak</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Nazorat Ostida</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">Barqaror holat</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Zararli Organizmlar Ro'yxati</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>№</TableHead>
                  <TableHead>Nomi</TableHead>
                  <TableHead>Hudud</TableHead>
                  <TableHead>Xavf Darajasi</TableHead>
                  <TableHead>Zararlangan Maydon (ga)</TableHead>
                  <TableHead>Holat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pestsData.map((pest, index) => (
                  <TableRow key={pest.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{pest.name}</TableCell>
                    <TableCell>{pest.region}</TableCell>
                    <TableCell>{getLevelBadge(pest.level)}</TableCell>
                    <TableCell>{pest.affected} ga</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        pest.status === 'Faol' 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {pest.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}