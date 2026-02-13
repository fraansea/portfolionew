import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LenisProvider from "./providers/LenisProvider";
import ProjectDetails from "./pages/projects/ProjectDetails";
import Layout from "./components/Layout";
import AdminDashboard from "./pages/admin/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LenisProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Admin - edit all details, no login required */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Main site routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<Index />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />

                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LenisProvider>
  </QueryClientProvider>
);

export default App;
