import { Play, Pause, RotateCcw, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { calculateSpeedKmH, calculateTotalDistance } from '@/utils/speedCalculator';

export default function ControlPanel({
  currentPosition,
  currentIndex,
  routeData,
  isPlaying,
  onTogglePlay,
  onReset,
}) {
  const progress = routeData.length > 0 ? ((currentIndex + 1) / routeData.length) * 100 : 0;

  return (
    <div className="absolute top-4 right-4 z-[1000] w-full max-w-xs md:max-w-sm mx-4 md:mx-0">
      <div className="bg-card/95 backdrop-blur-sm border border-card-border rounded-lg shadow-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Navigation className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-card-foreground">Vehicle Status</h2>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-start">
            <span className="text-sm font-medium text-muted-foreground">Coordinates:</span>
            <span className="text-xs font-mono text-primary font-medium text-right" data-testid="text-coordinates">
              {currentPosition?.lat?.toFixed(6)}, {currentPosition?.lng?.toFixed(6)}
            </span>
          </div>

          <div className="flex justify-between items-start">
            <span className="text-sm font-medium text-muted-foreground">Timestamp:</span>
            <span className="text-xs font-medium text-card-foreground text-right" data-testid="text-timestamp">
              {currentPosition?.timestamp
                ? new Date(currentPosition.timestamp).toLocaleTimeString()
                : 'N/A'}
            </span>
          </div>

          <div className="flex justify-between items-start">
            <span className="text-sm font-medium text-muted-foreground">Speed:</span>
            <span className="text-xs font-medium text-card-foreground" data-testid="text-speed">
              {calculateSpeedKmH(currentIndex, routeData)} km/h
            </span>
          </div>

          <div className="flex justify-between items-start">
            <span className="text-sm font-medium text-muted-foreground">Distance:</span>
            <span className="text-xs font-medium text-card-foreground" data-testid="text-distance">
              {calculateTotalDistance(routeData, currentIndex)} km
            </span>
          </div>

          <div className="pt-2">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-muted-foreground">Progress</span>
              <span className="text-xs font-medium text-card-foreground" data-testid="text-progress">
                {currentIndex + 1} / {routeData.length}
              </span>
            </div>
            <div className="w-full bg-secondary rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={onTogglePlay}
            className="flex-1 gap-2"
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
            data-testid="button-reset"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
