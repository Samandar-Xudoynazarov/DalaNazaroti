import { Link, useLocation } from 'react-router-dom';
import { 
  Map, 
  Cloud, 
  Bug, 
  Activity, 
  Leaf, 
  Package, 
  BarChart3, 
  FileText, 
  LayoutGrid,
  Users,
  Settings,
  X
} from 'lucide-react';

const menuItems = [
  { icon: LayoutGrid, label: 'Dashboard', path: '/' },
  { icon: Map, label: 'Xarita', path: '/map' },
  { icon: Cloud, label: 'Ob-havo', path: '/weather' },
  { icon: Bug, label: 'Zararli organizmlar', path: '/pests' },
  { icon: Activity, label: 'Monitoring', path: '/monitoring' },
  { icon: Leaf, label: 'Dala cheti', path: '/field-edge' },
  { icon: Package, label: 'Organik mahsulotlar', path: '/organic' },
  { icon: BarChart3, label: 'Statistika', path: '/' },
  { icon: FileText, label: 'Hisobotlar', path: '/reports' },
  { icon: Users, label: 'Admin Panel', path: '/admin' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col z-50
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://mgx-backend-cdn.metadl.com/generate/images/967333/2026-02-12/b277c7a9-0184-4aec-b8b2-5aad569811af.png" 
              alt="DALA NAZORATI" 
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-emerald-600">DALA</h1>
              <p className="text-sm text-gray-600">NAZORATI</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-600 border-r-4 border-emerald-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-gray-200">
          <button 
            onClick={onClose}
            className="w-full flex items-center gap-3 hover:bg-gray-50 p-2 rounded transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
              <span className="text-emerald-600 font-semibold">PA</span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-gray-900">Pulatov Abrorjon S.</p>
              <p className="text-xs text-gray-500">Yuz Aniqlanmagan</p>
            </div>
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </>
  );
}