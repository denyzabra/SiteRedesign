import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import WebsiteDesign from "@/pages/website-design";
import ManagedHosting from "@/pages/managed-hosting";
import GetEmails from "@/pages/get-emails";
import GetLogo from "@/pages/get-logo";
import DigitalMarketing from "@/pages/digital-marketing";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/home" component={Home} />
      <Route path="/website-design" component={WebsiteDesign} />
      <Route path="/managed-hosting" component={ManagedHosting} />
      <Route path="/get-emails" component={GetEmails} />
      <Route path="/get-logo" component={GetLogo} />
      <Route path="/digital-marketing" component={DigitalMarketing} />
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
