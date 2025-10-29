
import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Play, Pause, RotateCcw, Car } from 'lucide-react';
import MapLayerControl from './MapLayerControl';
import { VehicleIcon } from './VehicleIcon';
import vehicleData from '@/data/vehicle-routes.json';
import 'leaflet/dist/leaflet.css';

const HYDERABAD_CENTER = [17.385044, 78.486671];
const UPDATE_INTERVAL = 2000;

function MapViewController({ center }) {
  const map = useMap();
  
  useEffect(() => {
    // Only pan to center without changing zoom level
    map.panTo(center, { animate: true, duration: 0.5 });
  }, [center, map]);
  
  return null;
}

function createVehicleIcon(iconType, color) {
  return L.divIcon({
    className: 'vehicle-marker',
    html: `
      <div style="
        font-size: 32px;
        filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));
        transform: translate(-16px, -16px);
      ">
        🚗
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

function calculateSpeedKmH(currentIndex, routeData) {
  if (currentIndex === 0 || routeData.length <= 1) return '0.00';

  const currPoint = routeData[currentIndex];
  const prevPoint = routeData[currentIndex - 1];

  if (!prevPoint || !currPoint) return '0.00';

  // Haversine formula for accurate distance calculation
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((currPoint.lat - prevPoint.lat) * Math.PI) / 180;
  const dLon = ((currPoint.lng - prevPoint.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((prevPoint.lat * Math.PI) / 180) *
      Math.cos((currPoint.lat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = R * c;

  const timeDeltaMs =
    new Date(currPoint.timestamp).getTime() -
    new Date(prevPoint.timestamp).getTime();
  const timeDeltaHours = timeDeltaMs / (1000 * 60 * 60);

  if (timeDeltaHours <= 0) return '0.00';

  const speed = distanceKm / timeDeltaHours;
  return speed.toFixed(2);
}

function calculateTotalDistance(routeData, endIndex) {
  let totalDistance = 0;
  const R = 6371;
  
  for (let i = 1; i <= endIndex && i < routeData.length; i++) {
    const curr = routeData[i];
    const prev = routeData[i - 1];
    
    const dLat = ((curr.lat - prev.lat) * Math.PI) / 180;
    const dLon = ((curr.lng - prev.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((prev.lat * Math.PI) / 180) *
        Math.cos((curr.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    totalDistance += R * c;
  }
  return totalDistance.toFixed(3);
}

export default function EnhancedVehicleMap() {
  const [vehicle, setVehicle] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mapLayer, setMapLayer] = useState('street');
  const [isLoading, setIsLoading] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const intervalRef = useRef(null);

  useEffect(() => {
    try {
      const carVehicle = vehicleData.vehicles.find((v) => v.type === 'car');
      if (carVehicle) {
        const loadedVehicle = {
          ...carVehicle,
          routeData: carVehicle.route.slice(0, 50).map((p) => ({
            lat: p.latitude,
            lng: p.longitude,
            timestamp: p.timestamp,
          })),
        };
        setVehicle(loadedVehicle);
      }
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading vehicle data:', error);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPlaying && vehicle && currentIndex < vehicle.routeData.length - 1) {
      const interval = UPDATE_INTERVAL / playbackSpeed;
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          if (prevIndex >= vehicle.routeData.length - 1) {
            setIsPlaying(false);
            return prevIndex;
          }
          return prevIndex + 1;
        });
      }, interval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentIndex, vehicle, playbackSpeed]);

  const togglePlay = () => {
    if (vehicle) {
      if (currentIndex >= vehicle.routeData.length - 1) {
        setCurrentIndex(0);
        setIsPlaying(true);
      } else {
        setIsPlaying(!isPlaying);
      }
    }
  };

  const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground font-medium">Loading vehicle data...</p>
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-destructive font-medium">No car vehicle found</p>
        </div>
      </div>
    );
  }

  const currentPosition = vehicle.routeData[currentIndex];
  const mapCenter = currentPosition ? [currentPosition.lat, currentPosition.lng] : HYDERABAD_CENTER;
  const traveledRoute = vehicle.routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng]);
  const speed = calculateSpeedKmH(currentIndex, vehicle.routeData);
  const distance = calculateTotalDistance(vehicle.routeData, currentIndex);
  const progress = ((currentIndex + 1) / vehicle.routeData.length) * 100;
  const currentPositionNumber = currentIndex + 1;
  const totalPositions = vehicle.routeData.length;

  const tileUrls = {
    street: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  };

  return (
    <div className="h-screen w-full relative bg-muted">
      <MapContainer
        center={HYDERABAD_CENTER}
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        style={{ background: '#e5e7eb' }}
      >
        <MapViewController center={mapCenter} />
        
        <TileLayer
          attribution={
            mapLayer === 'satellite'
              ? '&copy; <a href="https://www.esri.com/">Esri</a>'
              : '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          }
          url={tileUrls[mapLayer]}
        />

        {traveledRoute.length > 1 && (
          <Polyline
            pathOptions={{
              color: vehicle.color,
              weight: 6,
              opacity: 0.9,
              lineCap: 'round',
              lineJoin: 'round',
            }}
            positions={traveledRoute}
          />
        )}

        {currentPosition && (
          <Marker
            position={[currentPosition.lat, currentPosition.lng]}
            icon={createVehicleIcon(vehicle.iconType, vehicle.color)}
          />
        )}
      </MapContainer>

      <MapLayerControl currentLayer={mapLayer} onLayerChange={setMapLayer} />

      {/* Vehicle Status Panel */}
      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-[1000] w-[calc(100vw-1rem)] sm:w-80 md:w-96 max-w-full">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 border-b bg-gray-50">
            <div className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600">
              <Car className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-gray-800">Vehicle Status</h2>
          </div>

          {/* Car Image Display */}
          <div className="px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-blue-50 to-blue-100 border-b">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg shadow-md flex items-center justify-center">
                <div className="text-4xl sm:text-5xl">🚗</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-gray-700">Vehicle ID</div>
                <div className="text-base sm:text-lg font-bold text-blue-600">CAR-001</div>
                <div className="flex items-center gap-1 sm:gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs text-gray-600">Active & Tracking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status Information */}
          <div className="px-3 sm:px-4 py-2 sm:py-3 space-y-2 sm:space-y-3">
            <div className="flex justify-between items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">Coordinates:</span>
              <span className="text-xs sm:text-sm font-medium text-blue-600 text-right truncate">
                {currentPosition.lat.toFixed(4)}, {currentPosition.lng.toFixed(4)}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">Timestamp:</span>
              <span className="text-xs sm:text-sm font-medium text-gray-800 text-right">
                {currentPosition.timestamp
                  ? new Date(currentPosition.timestamp).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                      hour12: true
                    })
                  : 'N/A'}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">Speed:</span>
              <span className="text-xs sm:text-sm font-medium text-gray-800">{speed} km/h</span>
            </div>

            <div className="flex justify-between items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">Distance:</span>
              <span className="text-xs sm:text-sm font-medium text-gray-800">{distance} km</span>
            </div>

            {/* Progress */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs sm:text-sm gap-2">
                <span className="text-gray-600 flex-shrink-0">Progress</span>
                <span className="font-medium text-gray-800">{currentPositionNumber} / {totalPositions}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Speed Control */}
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between mb-2 gap-2">
                <span className="text-xs sm:text-sm text-gray-600 flex-shrink-0">Playback Speed:</span>
                <span className="text-xs sm:text-sm font-medium text-gray-800">{playbackSpeed}x</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                <button
                  onClick={() => setPlaybackSpeed(0.5)}
                  className={`px-2 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded transition-colors ${
                    playbackSpeed === 0.5
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                  }`}
                >
                  0.5x
                </button>
                <button
                  onClick={() => setPlaybackSpeed(1)}
                  className={`px-2 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded transition-colors ${
                    playbackSpeed === 1
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                  }`}
                >
                  1x
                </button>
                <button
                  onClick={() => setPlaybackSpeed(2)}
                  className={`px-2 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded transition-colors ${
                    playbackSpeed === 2
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                  }`}
                >
                  2x
                </button>
                <button
                  onClick={() => setPlaybackSpeed(3)}
                  className={`px-2 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded transition-colors ${
                    playbackSpeed === 3
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300'
                  }`}
                >
                  3x
                </button>
              </div>
            </div>

            {/* Play Button */}
            <button
              onClick={togglePlay}
              className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-3 sm:py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm sm:text-base touch-manipulation"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 sm:w-5 sm:h-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 sm:w-5 sm:h-5" />
                  Play
                </>
              )}
            </button>

            {/* Reset Button */}
            <button
              onClick={resetSimulation}
              className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 font-medium py-2.5 sm:py-3 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm sm:text-base touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
