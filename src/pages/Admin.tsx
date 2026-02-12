import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { farmers, inspectors } from '@/data/mockData';
import { Plus, Edit, Trash2, Users, UserCheck } from 'lucide-react';
import { useState } from 'react';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'farmers' | 'inspectors'>('farmers');

  return (
    <Layout title="Admin Panel">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami Fermerlar</CardTitle>
              <Users className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{farmers.length}</div>
              <p className="text-xs text-muted-foreground">Ro'yxatdan o'tgan fermerlar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jami Inspektorlar</CardTitle>
              <UserCheck className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inspectors.length}</div>
              <p className="text-xs text-muted-foreground">Faol inspektorlar</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <div className="flex gap-4 px-6">
              <button
                onClick={() => setActiveTab('farmers')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'farmers'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Fermerlar
              </button>
              <button
                onClick={() => setActiveTab('inspectors')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'inspectors'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Inspektorlar
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'farmers' ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Fermerlar Ro'yxati</h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                        <Plus className="w-4 h-4" />
                        Yangi Fermer
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Yangi Fermer Qo'shish</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nomi</Label>
                          <Input id="name" placeholder="Fermer xo'jaligi nomi" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="inn">INN</Label>
                          <Input id="inn" placeholder="INN raqami" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="address">Manzil</Label>
                          <Input id="address" placeholder="To'liq manzil" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="area">Maydon (ga)</Label>
                          <Input id="area" type="number" placeholder="Umumiy maydon" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Telefon</Label>
                          <Input id="phone" placeholder="+998 XX XXX XX XX" />
                        </div>
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Saqlash</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>№</TableHead>
                      <TableHead>Nomi</TableHead>
                      <TableHead>INN</TableHead>
                      <TableHead>Manzil</TableHead>
                      <TableHead>Maydon (ga)</TableHead>
                      <TableHead>Telefon</TableHead>
                      <TableHead>Amallar</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {farmers.map((farmer, index) => (
                      <TableRow key={farmer.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="font-medium">{farmer.name}</TableCell>
                        <TableCell>{farmer.inn}</TableCell>
                        <TableCell>{farmer.address}</TableCell>
                        <TableCell>{farmer.totalArea}</TableCell>
                        <TableCell>{farmer.phone}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="w-4 h-4 text-blue-600" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Inspektorlar Ro'yxati</h3>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                        <Plus className="w-4 h-4" />
                        Yangi Inspektor
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Yangi Inspektor Qo'shish</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="inspector-name">To'liq Ismi</Label>
                          <Input id="inspector-name" placeholder="Familiya Ism Otasining ismi" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="inspector-area">Javobgar Maydon (ga)</Label>
                          <Input id="inspector-area" type="number" placeholder="Maydon hajmi" />
                        </div>
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700">Saqlash</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>№</TableHead>
                      <TableHead>Ismi</TableHead>
                      <TableHead>Foiz</TableHead>
                      <TableHead>Jami Maydon (ga)</TableHead>
                      <TableHead>Tekshirilgan (ga)</TableHead>
                      <TableHead>Holat</TableHead>
                      <TableHead>Amallar</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inspectors.map((inspector, index) => (
                      <TableRow key={inspector.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="font-medium">{inspector.name}</TableCell>
                        <TableCell>
                          <span className={`font-semibold ${inspector.percentage >= 2 ? 'text-red-600' : 'text-orange-600'}`}>
                            {inspector.percentage}%
                          </span>
                        </TableCell>
                        <TableCell>{inspector.totalArea.toFixed(2)}</TableCell>
                        <TableCell>{inspector.inspectedArea.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            inspector.status === 'active' 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {inspector.status === 'active' ? 'Faol' : 'Nofaol'}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon">
                              <Edit className="w-4 h-4 text-blue-600" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}