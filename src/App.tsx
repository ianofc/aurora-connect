import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Explorar from "./pages/Explorar";
import Gaia from "./pages/Gaia";
import Perfil from "./pages/Perfil";
import Canal from "./pages/Canal";
import Configuracoes from "./pages/Configuracoes";
import Busca from "./pages/Busca";
import Notificacoes from "./pages/Notificacoes";
import Analytics from "./pages/Analytics";
import Comunidades from "./pages/Comunidades";
import Reels from "./pages/Reels";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/explorar" element={<Explorar />} />
            <Route path="/gaia" element={<Gaia />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/canal" element={<Canal />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
            <Route path="/busca" element={<Busca />} />
            <Route path="/notificacoes" element={<Notificacoes />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/comunidades" element={<Comunidades />} />
            <Route path="/reels" element={<Reels />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
