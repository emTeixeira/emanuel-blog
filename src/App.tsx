import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";
import BlogLayout from "./layouts/BlogLayout";
import Index from "./pages/Index";
import PostPage from "./pages/PostPage";
import TextosPage from "./pages/TextosPage";
import PoemasPage from "./pages/PoemasPage";
import SobrePage from "./pages/SobrePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route element={<BlogLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/textos" element={<TextosPage />} />
              <Route path="/poemas" element={<PoemasPage />} />
              <Route path="/sobre" element={<SobrePage />} />
              <Route path="/texto/:slug" element={<PostPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
