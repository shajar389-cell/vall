import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import ValentineQuestion from "./pages/ValentineQuestion";
import Acceptance from "./pages/Acceptance";
import LoveLetters from "./pages/LoveLetters";
import MemoriesGallery from "./pages/MemoriesGallery";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ValentineQuestion />} />
          <Route path="/yes" element={<Acceptance />} />
          <Route path="/letters" element={<LoveLetters />} />
          <Route path="/gallery" element={<MemoriesGallery />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <SpeedInsights />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
