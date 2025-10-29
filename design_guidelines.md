# Design Guidelines: Vehicle Movement Tracking Application

## Design Approach

**Selected Approach:** Design System with Reference Inspiration

This application falls into the utility-focused category with data visualization needs. Drawing inspiration from Google Maps, Uber, and Waze for their clean, functional interfaces while maintaining unique character. The design prioritizes information clarity, quick decision-making, and spatial awareness.

**Core Principles:**
- Information hierarchy over decoration
- Spatial efficiency for map-first experience
- Immediate visual feedback for simulation state
- Progressive disclosure of technical data
- Mobile-first responsive strategy

---

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts CDN) - for UI elements, controls, labels
- Monospace: JetBrains Mono (via Google Fonts CDN) - for coordinate data, timestamps, technical readings

**Type Scale:**
- Headings: text-lg (18px) font-bold - for panel titles
- Body: text-sm (14px) font-medium - for labels and metadata
- Data Display: text-xs (12px) font-mono - for coordinates and technical readings
- Buttons: text-sm (14px) font-semibold - for action controls

**Hierarchy Strategy:**
Use weight and spacing rather than size variation. Bold headings with medium-weight body create clear content separation without overwhelming the compact interface.

---

## Layout System

**Spacing Primitives:**
Core spacing units: **2, 3, 4, 6, 8** (Tailwind scale)
- Micro spacing: p-2, gap-2 (8px) - between related data points
- Component padding: p-4 (16px) - card/panel internal spacing
- Section spacing: p-6 (24px) - larger containers
- Major separation: mb-8, mt-8 (32px) - between distinct sections

**Container Strategy:**
- Full viewport map: h-screen w-full
- Overlay panels: max-w-xs md:max-w-sm (320px mobile, 384px tablet+)
- Control panels: Fixed positioning with z-index layering
- Metadata cards: Compact, stackable design for mobile

**Grid System:**
Map occupies 100% viewport with absolutely positioned UI overlays. No traditional grid for this map-first application.

---

## Component Library

### A. Map Container
**Structure:** Full-screen base layer (z-0) with Leaflet integration
**Specifications:**
- Full viewport coverage: h-screen w-full
- Responsive zoom controls (standard Leaflet UI)
- Attribution maintained in bottom-right

### B. Control Panel (Top-Right Overlay)
**Structure:** Floating card with simulation controls and live metadata
**Layout:**
- Position: absolute top-4 right-4
- Width: w-full max-w-xs on mobile, md:max-w-sm on desktop
- Layering: z-[1000]
- Background: Semi-transparent backdrop blur effect
- Borders: Rounded corners (rounded-lg)
- Shadow: Deep shadow (shadow-xl) for elevation

**Content Organization:**
1. Panel Header: "Vehicle Status" with text-lg font-bold
2. Metadata Grid (space-y-3):
   - Current Coordinates (monospace display)
   - Timestamp (formatted time display)
   - Speed Calculation (km/h with units)
   - Distance Traveled
3. Action Button Row (flex gap-2):
   - Play/Pause toggle (primary action)
   - Reset button (secondary action)

### C. Route Visualization
**Planned Route (Gray Polyline):**
- Full route path displayed on map initialization
- Weight: 3px
- Semi-transparent for context

**Traveled Route (Red Polyline):**
- Dynamic path updates as vehicle progresses
- Weight: 5px
- Full opacity for emphasis
- Grows incrementally with each position update

### D. Vehicle Marker
**Design:** Custom icon using emoji (🚗) or SVG
**Specifications:**
- Size: 24x24px (iconSize)
- Rotation: Points in direction of travel
- Positioning: Precise lat/lng placement
- Animation: Smooth transitions between points (2-second intervals)

### E. Action Buttons
**Primary Button (Play/Pause):**
- Dynamic state: Green background when paused, red when playing
- Full-width in mobile, flex-1 in button row
- Padding: px-4 py-2
- Text: font-semibold
- Corners: rounded-lg
- Clear state indication through copy change

**Secondary Button (Reset):**
- Neutral styling
- Padding: px-4 py-2
- Text: font-semibold
- Corners: rounded-lg

### F. Data Display Components
**Coordinate Display:**
- Label + Value pattern
- Value in monospace font
- 6 decimal precision display
- Inline layout (label: value)

**Timestamp Display:**
- Formatted as localeTimeString
- Font-medium weight
- Contextual "Elapsed time" option

**Speed Indicator:**
- Calculated from point-to-point distance and time delta
- Displayed with units (km/h)
- Two decimal precision
- Fallback: "N/A" or "0.00" for edge cases

---

## Responsive Strategy

**Mobile (Base):**
- Control panel: Full-width with horizontal margins (mx-4)
- Metadata: Single column stack (space-y-2)
- Buttons: Full-width stack (flex-col gap-2)
- Map: Full viewport behind controls

**Tablet/Desktop (md:):**
- Control panel: Fixed max-width (max-w-sm), top-right corner
- Metadata: Remains single column for readability
- Buttons: Horizontal row (flex-row gap-2)
- Map: Full viewport with more visible area

**Touch Targets:**
All interactive elements minimum 44px height for mobile accessibility

---

## Visual Hierarchy

**Primary Focus:** Map and vehicle position (largest visual area)
**Secondary Focus:** Control panel (elevated, high-contrast card)
**Tertiary Focus:** Individual metadata items (organized, scannable list)

**Elevation Layering:**
1. Base: Map (z-0)
2. Route lines: Polylines on map layer
3. Vehicle marker: Prominent on map
4. UI Controls: Floating panel (z-[1000])

**Information Density:**
Compact but not cramped. Each metadata item has breathing room (space-y-3) while maintaining efficiency. Technical data uses monospace for scanability and precision reading.

---

## Accessibility Considerations

- Sufficient contrast ratios for text overlays on map
- Clear focus states for keyboard navigation
- ARIA labels for play/pause state changes
- Semantic HTML structure in control panels
- Touch-friendly button sizing (minimum 44px)
- Screen reader announcements for simulation state changes

---

## Images

**No hero images required** for this application. The interactive map serves as the primary visual element and hero content.

**Icon Usage:**
- Heroicons (via CDN) for UI controls if needed (play, pause, reset icons)
- Vehicle marker: Custom emoji or simple SVG representation
- Map tiles: Standard OpenStreetMap tiles via TileLayer