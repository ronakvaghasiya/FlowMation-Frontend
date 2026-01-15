import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import { ProtectedRoute } from "./lib/protected-route";
import { AuthProvider, useAuth } from "./hooks/use-auth";
import { Loader2 } from "lucide-react";

// Import page components
import CampaignsPage from "@/pages/campaigns-page";
import CampaignCreationPage from "@/pages/campaign-creation-page";
import CampaignDetailPage from "@/pages/campaign-detail-page";
import CampaignEditPage from "@/pages/campaign-edit-page";
import TasksPage from "@/pages/tasks-page";
import TemplateCreationPage from "@/pages/template-creation-page";

// Import remaining page components
import TemplatesPage from "@/pages/templates-page";
import TaskPilotPage from "@/pages/task-pilot-page";
import AnalyticsPage from "@/pages/analytics-page";
import LandingPage from "@/pages/landing-page";
import HomeLandingPage from "@/pages/home-landing-page-centered";
import SettingsPage from "@/pages/settings-page";

// Import new landing pages
import FeaturesPage from "@/pages/features-page-centered";
import HowItWorksPage from "@/pages/how-it-works-page-centered";
import PricingPage from "@/pages/pricing-page-centered";
import AboutPage from "@/pages/about-page-centered";

// Import the template detail page
import TemplateDetailPage from "@/pages/template-detail-page";

// Import the actual profile page
import ProfilePage from "@/pages/profile-page";

// Home page with auth redirection
const HomeRoute = () => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  return user ? <Redirect to="/dashboard" /> : <HomeLandingPage />;
};

function Router() {
  return (
    <Switch>
      {/* Landing Pages (Public) */}
      <Route path="/" component={HomeRoute} />
      <Route path="/features" component={FeaturesPage} />
      <Route path="/how-it-works" component={HowItWorksPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/welcome" component={LandingPage} />
      
      {/* Main dashboard */}
      <ProtectedRoute path="/dashboard" component={HomePage} />
      
      {/* Authentication */}
      <Route path="/auth" component={AuthPage} />
      
      {/* Campaign routes */}
      <ProtectedRoute path="/campaigns" component={CampaignsPage} />
      <ProtectedRoute path="/campaigns/new" component={CampaignCreationPage} />
      <ProtectedRoute path="/campaigns/:id/edit" component={CampaignEditPage} />
      <ProtectedRoute path="/campaigns/:id" component={CampaignDetailPage} />
      
      {/* Template routes */}
      <ProtectedRoute path="/templates" component={TemplatesPage} />
      <ProtectedRoute path="/templates/new" component={TemplateCreationPage} />
      <ProtectedRoute path="/templates/:id" component={TemplateDetailPage} />
      
      {/* Task management */}
      <ProtectedRoute path="/tasks" component={TasksPage} />
      <ProtectedRoute path="/taskpilot" component={TaskPilotPage} />
      
      {/* Analytics & Reports */}
      <ProtectedRoute path="/analytics" component={AnalyticsPage} />
      
      {/* User settings & profile */}
      <ProtectedRoute path="/profile" component={ProfilePage} />
      <ProtectedRoute path="/settings" component={SettingsPage} />
      
      {/* 404 page */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
