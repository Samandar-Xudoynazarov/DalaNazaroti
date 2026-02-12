import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

export default function FieldEdge() {
  const fieldEdgeData = [
    { id: 1, farmer: '"KO\'K TERAKZOR" FX', area: 150.5, edgeLength: 2.5, condition: 'Yaxshi', lastCheck: '15.01.2026' },
    { id: 2, farmer: '"AVANGARD" FX', area: 200.3, edgeLength: 3.2, condition: 'O\'rta', lastCheck: '18.01.2026' },
    { id: 3, farmer: '"DIYORBEK OLMALARI" FX', area: 180.7, edgeLength: 2.8, condition: 'Yaxshi', lastCheck: '20.01.2026' },
    { id: 4, farmer: '"ZIYOVUDDIN FAROVON" FX', area: 220.4, edgeLength: 3.5, condition: 'Yomon', lastCheck: '22.01.2026' },
  ];

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case 'Yaxshi':
        return <Badge className="bg-green-500 hover:bg-green-600">Yaxshi</Badge>;
      case 'O\'rta':
        return <Badge className="bg-orange-500 hover:bg-orange-600">O'rta</Badge>;
      case 'Yomon':
        return <Badge className="bg-red-500 hover:bg-red-600">Yomon</Badge>;
      default:
        return <Badge>{condition}</Badge>;
    }
  };

  return (
    <Layout title="Dala Cheti">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Dala Cheti Monitoring</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>№</TableHead>
                  <TableHead>Fermer Xo'jaligi</TableHead>
                  <TableHead>Maydon (ga)</TableHead>
                  <TableHead>Chegara Uzunligi (km)</TableHead>
                  <TableHead>Holat</TableHead>
                  <TableHead>Oxirgi Tekshiruv</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fieldEdgeData.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{item.farmer}</TableCell>
                    <TableCell>{item.area} ga</TableCell>
                    <TableCell>{item.edgeLength} km</TableCell>
                    <TableCell>{getConditionBadge(item.condition)}</TableCell>
                    <TableCell>{item.lastCheck}</TableCell>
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