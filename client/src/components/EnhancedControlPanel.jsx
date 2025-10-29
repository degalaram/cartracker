import { Play, Pause, RotateCcw, Navigation, Gauge, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { VehicleIcon } from './VehicleIcon';
import { calculateSpeedKmH, calculateTotalDistance } from '@/utils/speedCalculator';

export default function EnhancedControlPanel({
  currentPosition,
  currentIndex,
  routeData,
  isPlaying,
  onTogglePlay,
  onReset,
  vehicleName,
  vehicleIconType,
  vehicleColor,
}) {
  const progress = routeData.length > 0 ? ((currentIndex + 1) / routeData.length) * 100 : 0;
  const speed = calculateSpeedKmH(currentIndex, routeData);
  const distance = calculateTotalDistance(routeData, currentIndex);

  if (!currentPosition) {
    return null;
  }

  return (
    <div className="absolute top-4 right-4 z-[1000] w-full max-w-sm mx-4 md:mx-0">
      <Card className="bg-card/95 backdrop-blur-sm border-card-border shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 border-b border-card-border">
          <div className="flex items-center gap-3">
            <div 
              className="p-3 rounded-full border-2" 
              style={{ 
                borderColor: vehicleColor,
                backgroundColor: `${vehicleColor}15`
              }}
            >
              <VehicleIcon 
                iconType={vehicleIconType || 'car'} 
                className="w-6 h-6" 
                style={{ color: vehicleColor, strokeWidth: 2.5 }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-card-foreground truncate">
                {vehicleName}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  Live Tracking
                </Badge>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Gauge className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">Speed</span>
              </div>
              <p className="text-lg font-bold text-card-foreground" data-testid="text-speed">
                {speed} <span className="text-sm font-normal text-muted-foreground">km/h</span>
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5" />
                <span className="text-xs font-medium">Distance</span>
              </div>
              <p className="text-lg font-bold text-card-foreground" data-testid="text-distance">
                {distance} <span className="text-sm font-normal text-muted-foreground">km</span>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Navigation className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Current Location</span>
            </div>
            <div className="bg-muted/30 rounded-md p-2.5">
              <p className="text-xs font-mono text-primary font-medium" data-testid="text-coordinates">
                {currentPosition?.lat?.toFixed(6)}, {currentPosition?.lng?.toFixed(6)}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Timestamp</span>
            </div>
            <div className="bg-muted/30 rounded-md p-2.5">
              <p className="text-xs font-medium text-card-foreground" data-testid="text-timestamp">
                {currentPosition?.timestamp
                  ? new Date(currentPosition.timestamp).toLocaleString('en-IN', {
                      timeZone: 'Asia/Kolkata',
                      dateStyle: 'short',
                      timeStyle: 'medium'
                    })
                  : 'N/A'}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-muted-foreground">Route Progress</span>
              <span className="text-xs font-bold" style={{ color: vehicleColor }} data-testid="text-progress">
                {currentIndex + 1} / {routeData.length}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
              <div
                className="h-2.5 rounded-full transition-all duration-300"
                style={{ 
                  width: `${progress}%`,
                  backgroundColor: vehicleColor 
                }}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              onClick={onTogglePlay}
              className="flex-1 gap-2 font-semibold"
              variant={isPlaying ? 'destructive' : 'default'}
              data-testid="button-toggle-play"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Play
                </>
              )}
            </Button>
            <Button
              onClick={onReset}
              variant="secondary"
              size="icon"
              className="flex-shrink-0"
              data-testid="button-reset"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
