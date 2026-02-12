export interface Inspector {
  id: string;
  name: string;
  percentage: number;
  totalArea: number;
  inspectedArea: number;
  status: 'active' | 'inactive';
}

export interface Monitoring {
  id: string;
  reportNumber: string;
  farmerName: string;
  inn: string;
  date: string;
  time: string;
  address: string;
  inspector: string;
  status: 'completed' | 'pending' | 'in-progress';
}

export interface Farmer {
  id: string;
  name: string;
  inn: string;
  address: string;
  totalArea: number;
  phone: string;
  region: string;
}

export interface Statistics {
  totalArea: number;
  inspectedArea: number;
  totalMonitoring: number;
  completedMonitoring: number;
  activeInspectors: number;
}