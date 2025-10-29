import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import ControlPanel from './ControlPanel';
import routeDataJson from '@/data/dummy-route.json';
import 'leaflet/dist/leaflet.css';

const INITIAL_CENTER = [17.385044, 78.486671];
const UPDATE_INTERVAL = 2000;

const vehicleIcon = L.divIcon({
  className: 'vehicle-marker',
  html: `
    <div style="
      font-size: 24px; 
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
      transform: translate(-12px, -12px);
    ">
      🚗
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function VehicleMap() {
  const [routeData, setRouteData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    try {
      const transformedData = routeDataJson.map((p) => ({
        lat: p.latitude,
        lng: p.longitude,
        timestamp: p.timestamp,
      }));

      setRouteData(transformedData);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading route data:', error);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPlaying && routeData.length > 0 && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          if (prevIndex >= routeData.length - 1) {
            setIsPlaying(false);
            return prevIndex;
          }
          return prevIndex + 1;
        });
      }, UPDATE_INTERVAL);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentIndex, routeData]);

  const togglePlay = () => {
    if (currentIndex >= routeData.length - 1) {
      setCurrentIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const resetSimulation = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const currentPosition = routeData[currentIndex] || routeData[0];
  const fullRouteCoords = routeData.map((p) => [p.lat, p.lng]);
  const traveledRouteCoords = routeData
    .slice(0, currentIndex + 1)
    .map((p) => [p.lat, p.lng]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-muted-foreground">Loading route data...</p>
        </div>
      </div>
    );
  }

  if (!routeData.length) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-destructive font-medium">Failed to load route data</p>
          <p className="text-muted-foreground text-sm mt-2">
            Please ensure dummy-route.json is available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full relative">
      <MapContainer
        center={INITIAL_CENTER}
        zoom={15}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        style={{ background: '#e5e7eb' }}
      >
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {fullRouteCoords.length > 0 && (
          <Polyline
            pathOptions={{
              color: '#9ca3af',
              weight: 3,
              opacity: 0.5,
            }}
            positions={fullRouteCoords}
          />
        )}

        {traveledRouteCoords.length > 0 && (
          <Polyline
            pathOptions={{
              color: 'hsl(210, 85%, 45%)',
              weight: 5,
              opacity: 0.8,
            }}
            positions={traveledRouteCoords}
          />
        )}

        {currentPosition && (
          <Marker
            position={[currentPosition.lat, currentPosition.lng]}
            icon={vehicleIcon}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold mb-1">Current Position</p>
                <p className="font-mono text-xs">
                  {currentPosition.lat.toFixed(6)}, {currentPosition.lng.toFixed(6)}
                </p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      <ControlPanel
        currentPosition={currentPosition}
        currentIndex={currentIndex}
        routeData={routeData}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onReset={resetSimulation}
      />
    </div>
  );
}
