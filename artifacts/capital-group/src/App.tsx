import { AppLayout } from "@/components/layout/AppLayout";
import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import PlanSnapshot from "@/pages/plan-snapshot";
import Allocation from "@/pages/allocation";
import Holdings from "@/pages/holdings";
import Proposals from "@/pages/proposals";
import ParticipantOutcomes from "@/pages/participant-outcomes";
import PitchBook from "@/pages/pitch-book";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/plan-snapshot" component={PlanSnapshot} />
        <Route path="/allocation" component={Allocation} />
        <Route path="/holdings" component={Holdings} />
        <Route path="/proposals" component={Proposals} />
        <Route path="/participant-outcomes" component={ParticipantOutcomes} />
        <Route path="/pitch-book" component={PitchBook} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
