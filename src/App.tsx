import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import ReportIssuePage from "./pages/citizen/ReportIssuePage";
import MyReportsPage from "./pages/citizen/MyReportsPage";
import NotificationsPage from "./pages/citizen/NotificationsPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminIssuesPage from "./pages/admin/AdminIssuesPage";
import AssignIssuePage from "./pages/admin/AssignIssuePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Citizen Routes */}
          <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
          <Route path="/citizen/report" element={<ReportIssuePage />} />
          <Route path="/citizen/my-reports" element={<MyReportsPage />} />
          <Route path="/citizen/notifications" element={<NotificationsPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/issues" element={<AdminIssuesPage />} />
          <Route path="/admin/assign" element={<AssignIssuePage />} />
          
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
