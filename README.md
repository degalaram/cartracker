# Vehicle Movement Tracker

A frontend-only React application that simulates real-time vehicle movement on an interactive map. This project demonstrates vehicle route tracking with smooth animations, live position updates, and comprehensive metadata display.

## Features

- **Interactive Map Integration**: Uses React-Leaflet to display an interactive OpenStreetMap
- **Real-time Simulation**: Vehicle marker moves along a predefined route with 2-second intervals
- **Route Visualization**: 
  - Gray polyline showing the complete planned route
  - Blue polyline showing the traveled path
- **Playback Controls**: Play, Pause, and Reset buttons to control the simulation
- **Live Metadata Display**:
  - Current GPS coordinates (latitude/longitude)
  - Timestamp for current position
  - Calculated speed in km/h
  - Total distance traveled
  - Progress indicator
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean UI**: Modern interface with Tailwind CSS and shadcn/ui components

## Tech Stack

- **React 18** (JavaScript, no TypeScript)
- **React-Leaflet** - Map integration
- **Leaflet.js** - Mapping library
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd vehicle-tracker-app
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5000`

## Deployment

### Deploy to Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect the Vite configuration
4. Deploy!

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Update `vite.config.ts` with your repository base path
2. Build and deploy:
```bash
npm run build
npx gh-pages -d dist
```

## Project Structure

```
vehicle-tracker-app/
├── public/
│   └── dummy-route.json          # Route data with coordinates and timestamps
├── client/
│   └── src/
│       ├── components/
│       │   ├── VehicleMap.jsx    # Main map component
│       │   ├── ControlPanel.jsx  # Control panel with metadata
│       │   └── examples/         # Component examples
│       ├── utils/
│       │   └── speedCalculator.js # Speed and distance calculations
│       ├── App.jsx               # Root component
│       ├── main.jsx             # Entry point
│       └── index.css            # Global styles
├── vercel.json                   # Vercel configuration
└── package.json
```

## Customization

### Modify Route Data

Edit `public/dummy-route.json` to change the vehicle's route:

```json
[
  {
    "latitude": 17.385044,
    "longitude": 78.486671,
    "timestamp": "2024-07-20T10:00:00Z"
  },
  ...
]
```

### Adjust Simulation Speed

In `VehicleMap.jsx`, modify the `UPDATE_INTERVAL` constant:

```javascript
const UPDATE_INTERVAL = 2000; // milliseconds between updates
```

### Change Map Tiles

In `VehicleMap.jsx`, update the `TileLayer` URL to use different map styles:

```javascript
<TileLayer
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>
```

## Assignment Requirements Met

✅ Map Integration - React-Leaflet with OpenStreetMap  
✅ Dummy Location Data - JSON file with coordinates and timestamps  
✅ Real-time Movement - Updates every 2 seconds with smooth progression  
✅ Route Visualization - Polylines for planned and traveled paths  
✅ Vehicle Marker - Custom marker with position updates  
✅ Playback Controls - Play, Pause, and Reset functionality  
✅ Metadata Display - Coordinates, timestamp, speed, distance, progress  
✅ Responsive Design - Mobile and desktop compatible  
✅ Clean Code - Modular components, well-organized structure  
✅ Easy Deployment - Vercel-ready configuration included  

## License

MIT

## Contact

For questions or support, please reach out via the assignment contact information.
