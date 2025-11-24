import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Tools from "@/pages/Tools";
import Services from "@/pages/Services";
import Mentors from "@/pages/Mentors";
import ToolDetail from "@/pages/ToolDetail";
import ServiceDetail from "@/pages/ServiceDetail";
import MentorDetail from "@/pages/MentorDetail";
import BlueprintGenerator from "@/pages/BlueprintGenerator";
import Calculators from "@/pages/Calculators";
import YouTubeCalculator from "@/pages/YouTubeCalculator";
import AffiliateCalculator from "@/pages/AffiliateCalculator";
import DropshippingCalculator from "@/pages/DropshippingCalculator";
import BloggingCalculator from "@/pages/BloggingCalculator";
import TikTokCalculator from "@/pages/TikTokCalculator";
import InstagramCalculator from "@/pages/InstagramCalculator";
import TwitchCalculator from "@/pages/TwitchCalculator";
import FreelanceCalculator from "@/pages/FreelanceCalculator";
import DigitalProductCalculator from "@/pages/DigitalProductCalculator";
import NewsletterCalculator from "@/pages/NewsletterCalculator";
import DropServicingCalculator from "@/pages/DropServicingCalculator";
import YouTubeShortsCalculator from "@/pages/YouTubeShortsCalculator";
import Premium from "@/pages/Premium";
import Auth from "@/pages/Auth";
import Submit from "@/pages/Submit";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import AboutUs from "@/pages/AboutUs";
import Contact from "@/pages/Contact";
import Signup from "@/pages/signup";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import AdminPanel from "@/pages/admin/index";
import IncomeBlueprint from "@/pages/income-blueprint";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Directories */}
      <Route path="/tools" component={Tools} />
      <Route path="/services" component={Services} />
      <Route path="/mentors" component={Mentors} />
      
      {/* Detail Pages */}
      <Route path="/tools/:slug" component={ToolDetail} />
      <Route path="/services/:slug" component={ServiceDetail} />
      <Route path="/mentors/:slug" component={MentorDetail} />
      
      {/* Blueprint */}
      <Route path="/blueprint" component={BlueprintGenerator} />
      
      {/* Calculators */}
      <Route path="/calculators" component={Calculators} />
      <Route path="/calculators/youtube" component={YouTubeCalculator} />
      <Route path="/calculators/youtube-shorts" component={YouTubeShortsCalculator} />
      <Route path="/calculators/affiliate" component={AffiliateCalculator} />
      <Route path="/calculators/dropshipping" component={DropshippingCalculator} />
      <Route path="/calculators/blogging" component={BloggingCalculator} />
      <Route path="/calculators/tiktok" component={TikTokCalculator} />
      <Route path="/calculators/instagram" component={InstagramCalculator} />
      <Route path="/calculators/twitch" component={TwitchCalculator} />
      <Route path="/calculators/freelance" component={FreelanceCalculator} />
      <Route path="/calculators/digital-product" component={DigitalProductCalculator} />
      <Route path="/calculators/newsletter" component={NewsletterCalculator} />
      <Route path="/calculators/dropservicing" component={DropServicingCalculator} />
      
      {/* Legal Pages */}
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/about" component={AboutUs} />
      <Route path="/contact" component={Contact} />
      
      {/* Other Pages */}
      <Route path="/premium" component={Premium} />
      <Route path="/submit" component={Submit} />
      <Route path="/income-blueprint" component={IncomeBlueprint} />
      
      {/* Authentication */}
      <Route path="/signup" component={Signup} />
      <Route path="/login" component={Login} />
      <Route path="/auth" component={Auth} />
      
      {/* User Dashboard */}
      <Route path="/dashboard" component={Dashboard} />
      
      {/* Admin Panel */}
      <Route path="/admin" component={AdminPanel} />
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
