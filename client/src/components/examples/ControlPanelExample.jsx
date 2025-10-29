import ControlPanel from '../ControlPanel';

const mockRouteData = [
  { lat: 17.385044, lng: 78.486671, timestamp: '2024-07-20T10:00:00Z' },
  { lat: 17.385200, lng: 78.486800, timestamp: '2024-07-20T10:00:10Z' },
  { lat: 17.385450, lng: 78.487100, timestamp: '2024-07-20T10:00:20Z' },
  { lat: 17.385700, lng: 78.487400, timestamp: '2024-07-20T10:00:30Z' },
  { lat: 17.385950, lng: 78.487700, timestamp: '2024-07-20T10:00:40Z' },
];

export default function ControlPanelExample() {
  const currentPosition = mockRouteData[2];
  const currentIndex = 2;
  const isPlaying = false;

  const handleTogglePlay = () => {
    console.log('Play/Pause toggled');
  };

  const handleReset = () => {
    console.log('Reset triggered');
  };

  return (
    <div className="w-full h-screen bg-muted/20 p-4">
      <ControlPanel
        currentPosition={currentPosition}
        currentIndex={currentIndex}
        routeData={mockRouteData}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onReset={handleReset}
      />
    </div>
  );
}
