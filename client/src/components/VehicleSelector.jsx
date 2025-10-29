import { Car } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { VehicleIcon } from './VehicleIcon';

export default function VehicleSelector({ vehicles, selectedVehicle, onVehicleSelect }) {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] w-full max-w-sm mx-4 md:mx-0">
      <Card className="bg-card/95 backdrop-blur-sm border-card-border shadow-xl">
        <div className="p-4">
          <h3 className="text-sm font-bold text-card-foreground mb-3 flex items-center gap-2">
            <Car className="w-4 h-4" /> Active Vehicles
          </h3>
          <ScrollArea className="h-32">
            <div className="space-y-2">
              {vehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => onVehicleSelect(vehicle.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-all hover-elevate ${
                    selectedVehicle === vehicle.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-background'
                  }`}
                  data-testid={`button-select-${vehicle.id}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div 
                        className="p-2 rounded-md flex-shrink-0" 
                        style={{ 
                          backgroundColor: `${vehicle.color}20`,
                          border: `1px solid ${vehicle.color}40`
                        }}
                      >
                        <VehicleIcon 
                          iconType={vehicle.iconType} 
                          className="w-4 h-4" 
                          style={{ color: vehicle.color }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {vehicle.name}
                        </p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {vehicle.type}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={selectedVehicle === vehicle.id ? 'default' : 'secondary'}
                      className="text-xs flex-shrink-0"
                    >
                      {vehicle.route.length} pts
                    </Badge>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </Card>
    </div>
  );
}
