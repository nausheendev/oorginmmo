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
import Premium from "@/pages/Premium";
import Auth from "@/pages/Auth";
import Submit from "@/pages/Submit";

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
      <Route path="/calculators/affiliate" component={AffiliateCalculator} />
      <Route path="/calculators/dropshipping" component={DropshippingCalculator} />
      <Route path="/calculators/blogging" component={BloggingCalculator} />
      
      {/* Other Pages */}
      <Route path="/premium" component={Premium} />
      <Route path="/login" component={Auth} />
      <Route path="/submit" component={Submit} />
      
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
