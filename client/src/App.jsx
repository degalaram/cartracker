import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import EnhancedVehicleMap from "./components/EnhancedVehicleMap";

function App() {
  return (
    <TooltipProvider>
      <EnhancedVehicleMap />
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
