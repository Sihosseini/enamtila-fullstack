import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Practitioners from "./pages/Practitioners";
import Tents from "./pages/Tents";
import Marketplace from "./pages/Marketplace";
import Events from "./pages/Events";
import Community from "./pages/Community";
import Support from "./pages/Support";
import Couchsurfing from "./pages/Couchsurfing";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Landing} />
      <Route path="/home" component={Home} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/practitioners" component={Practitioners} />
      <Route path="/tents" component={Tents} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/events" component={Events} />
      <Route path="/community" component={Community} />
      <Route path="/support" component={Support} />
      <Route path="/couchsurfing" component={Couchsurfing} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
