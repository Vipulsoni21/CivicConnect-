import { MapPin, Navigation, Map } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LocationPickerProps {
  onConfirm: (location: { latitude: number; longitude: number; address: string }) => void;
}

export function LocationPicker({ onConfirm }: LocationPickerProps) {
  const mockLocation = {
    latitude: 40.7128,
    longitude: -74.0060,
    address: "123 Main St, New York, NY 10001"
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Confirm Location</h2>
        <p className="text-muted-foreground text-sm">
          Drag the pin to set the exact location of the issue.
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border shadow-sm bg-card flex flex-col">
        {/* Mock Map Area */}
        <div className="h-64 bg-slate-200 relative flex items-center justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, slate-400 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          {/* Accuracy Circle */}
          <div className="absolute h-32 w-32 rounded-full bg-primary/20 border border-primary/30 animate-pulse"></div>
          
          {/* Draggable Pin Mock */}
          <div className="absolute -mt-8 cursor-grab active:cursor-grabbing">
            <MapPin className="h-10 w-10 text-primary drop-shadow-md fill-white" />
          </div>

          <Button variant="secondary" size="icon" className="absolute bottom-4 right-4 rounded-full shadow-md h-10 w-10">
            <Navigation className="h-5 w-5 text-primary" />
          </Button>
          <Button variant="secondary" size="icon" className="absolute top-4 right-4 rounded-xl shadow-md h-10 w-10 bg-background/80 backdrop-blur">
            <Map className="h-5 w-5 text-foreground" />
          </Button>
        </div>
        
        <div className="p-4 flex items-center gap-3 bg-background border-t">
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
            <MapPin className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Approximate Address</p>
            <p className="text-sm font-medium truncate">{mockLocation.address}</p>
          </div>
        </div>
      </div>

      <Button 
        onClick={() => onConfirm(mockLocation)} 
        size="lg" 
        className="w-full rounded-xl h-14 text-base shadow-md"
      >
        Confirm Location
      </Button>
    </div>
  );
}
