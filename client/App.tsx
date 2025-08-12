import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import TestPage from "./pages/TestPage";
import Dashboard from "./pages/Dashboard";
import EnhancedDashboard from "./pages/EnhancedDashboard";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import Feedback from "./pages/Feedback";
import MemberFeedback from "./pages/MemberFeedback";
import EventManagement from "./pages/EventManagement";
import Members from "./pages/Members";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import PhaseDashboard from "./pages/PhaseDashboard";
import EnhancedClubManagement from "./pages/EnhancedClubManagement";
import UserPreferences from "./pages/UserPreferences";
import SupportTickets from "./pages/SupportTickets";
import Applicants from "./pages/Applicants";
import EnhancedApplicants from "./pages/EnhancedApplicants";
import MemberInduction from "./pages/MemberInduction";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import Weather from "./pages/Weather";
import MemberWeatherIntelligence from "./pages/MemberWeatherIntelligence";
import MemberEvents from "./pages/MemberEvents";
import ApplicantsAIInsights from "./pages/ApplicantsAIInsights";
import OperationsAIPage from "./pages/OperationsAI";
import Clubs from "./pages/Clubs";
import Applications from "./pages/Applications";
import ClubCommandCentre from "./pages/ClubCommandCentre";
import ClubsDashboard from "./pages/ClubsDashboard";
import SystemFields from "./pages/SystemFields";
import CustomFields from "./pages/CustomFields";
import BulkChirp from "./pages/BulkChirp";
import SystemStatus from "./pages/SystemStatus";
import Integrations from "./pages/Integrations";
import MemberDetail from "./pages/MemberDetail";
import ApplicantDetail from "./pages/ApplicantDetail";

export default function App() {
  // Create QueryClient inside component to avoid hook call issues
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            retry: 1,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Test route to verify React is working */}
          <Route path="/test" element={<TestPage />} />

          {/* Default route - landing page */}
          <Route path="/" element={<Index />} />

          {/* Public routes without sidebar */}
          <Route path="/marketing" element={<Index />} />
          <Route path="/phases" element={<PhaseDashboard />} />
          <Route path="/login" element={<Login />} />

          {/* Applicant routes - now use Layout for consistent navigation */}
          <Route
            path="/applicant-dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <ApplicantDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Protected routes with sidebar - require authentication */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <EnhancedDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard-classic"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberInduction />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <Layout>
                  <Feedback />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/member-feedback"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberFeedback />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/events"
            element={
              <ProtectedRoute>
                <Layout>
                  <EventManagement />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/members"
            element={
              <ProtectedRoute>
                <Layout>
                  <Members />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/clubs"
            element={
              <ProtectedRoute>
                <Layout>
                  <Clubs />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/club-management"
            element={
              <ProtectedRoute>
                <Layout>
                  <EnhancedClubManagement />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/preferences"
            element={
              <ProtectedRoute>
                <Layout>
                  <UserPreferences />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/support"
            element={
              <ProtectedRoute>
                <Layout>
                  <SupportTickets />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/applicants"
            element={
              <ProtectedRoute>
                <Layout>
                  <EnhancedApplicants />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/applicants-classic"
            element={
              <ProtectedRoute>
                <Layout>
                  <Applicants />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Layout>
                  <Settings />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/weather"
            element={
              <ProtectedRoute>
                <Layout>
                  <Weather />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/member-weather"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberWeatherIntelligence />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/member-events"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberEvents />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/applicants-ai"
            element={
              <ProtectedRoute>
                <Layout>
                  <ApplicantsAIInsights />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/operations-ai"
            element={
              <ProtectedRoute>
                <Layout>
                  <OperationsAIPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/applications"
            element={
              <ProtectedRoute>
                <Layout>
                  <Applications />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/club-command-centre"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClubCommandCentre />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/clubs-dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClubsDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/system-fields"
            element={
              <ProtectedRoute>
                <Layout>
                  <SystemFields />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/custom-fields"
            element={
              <ProtectedRoute>
                <Layout>
                  <CustomFields />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/bulk-chirp"
            element={
              <ProtectedRoute>
                <Layout>
                  <BulkChirp />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/system-status"
            element={
              <ProtectedRoute>
                <Layout>
                  <SystemStatus />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/integrations"
            element={
              <ProtectedRoute>
                <Layout>
                  <Integrations />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/members/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <MemberDetail />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/applicants/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <ApplicantDetail />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
