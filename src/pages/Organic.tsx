import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Leaf, Award, TrendingUp } from 'lucide-react';

export default function Organic() {
  const organicData = [
    { id: 1, farmer: '"EKO DALA" FX', product: 'Organik bug\'doy', area: 85.5, certified: true, yield: 45 },
    { id: 2, farmer: '"TABIAT MAHSULOTI" FX', product: 'Organik sabzavot', area: 62.3, certified: true, yield: 38 },
    { id: 3, farmer: '"YAM-YASHIL DALA" FX', product: 'Organik meva', area: 95.7, certified: false, yield: 52 },
    { id: 4, farmer: '"TOZA MAHSULOT" FX', product: 'Organik paxta', area: 120.4, certified: true, yield: 41 },
  ];

  return (
    <Layout title="Organik Mahsulotlar">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami Organik Maydon</CardTitle>
              <Leaf className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">363.9 ga</div>
              <p className="text-xs text-muted-foreground">4 ta fermer xo'jaligi</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sertifikatlangan</CardTitle>
              <Award className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">Organik sertifikat olgan</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">O'rtacha Hosildorlik</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">44 t/ga</div>
              <p className="text-xs text-muted-foreground">O'sish tendensiyasi</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Organik Mahsulotlar Ro'yxati</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>№</TableHead>
                  <TableHead>Fermer Xo'jaligi</TableHead>
                  <TableHead>Mahsulot Turi</TableHead>
                  <TableHead>Maydon (ga)</TableHead>
                  <TableHead>Sertifikat</TableHead>
                  <TableHead>Hosildorlik (t/ga)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {organicData.map((item, index) => (
                  <TableRow key={item.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{item.farmer}</TableCell>
                    <TableCell>{item.product}</TableCell>
                    <TableCell>{item.area} ga</TableCell>
                    <TableCell>
                      {item.certified ? (
                        <Badge className="bg-green-500 hover:bg-green-600">✓ Sertifikatlangan</Badge>
                      ) : (
                        <Badge variant="secondary">Jarayonda</Badge>
                      )}
                    </TableCell>
                    <TableCell>{item.yield} t/ga</TableCell>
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