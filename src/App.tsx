import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Monitoring from "./pages/Monitoring";
import Admin from "./pages/Admin";
import Weather from "./pages/Weather";
import Pests from "./pages/Pests";
import FieldEdge from "./pages/FieldEdge";
import Organic from "./pages/Organic";
import Reports from "./pages/Reports";
import MapPage from "./pages/Map";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/pests" element={<Pests />} />
          <Route path="/field-edge" element={<FieldEdge />} />
          <Route path="/organic" element={<Organic />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/map" element={<MapPage/>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;