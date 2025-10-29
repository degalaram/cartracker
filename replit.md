# Vehicle Movement Tracker

## Overview

A React-based web application that simulates real-time vehicle movement on interactive maps. The application displays vehicles traveling along predefined routes with smooth animations, live position tracking, and comprehensive metadata including speed, distance, and GPS coordinates. Built as a frontend-focused demonstration of geospatial visualization and real-time simulation capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with JSX (JavaScript, not TypeScript) as the primary UI framework
- **Vite** as the build tool and development server for fast HMR and optimized builds
- Component-based architecture with functional components and hooks for state management

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with custom design tokens
- Custom theme system with CSS variables for colors, supporting light/dark modes
- Design inspired by Google Maps, Uber, and Waze interfaces (map-first, utility-focused)

**Map Integration**
- **React-Leaflet** as the primary mapping library (React wrapper for Leaflet.js)
- **Leaflet.js** for core mapping functionality and OpenStreetMap tile integration
- Vehicle markers with smooth position transitions between route points
- Multiple polylines: gray for planned routes, blue for traveled paths
- Support for multiple simultaneous vehicle simulations with different route data

**State Management & Data Flow**
- Local component state using React hooks (useState, useEffect)
- **TanStack Query (React Query)** configured for API data fetching (though currently unused as app is frontend-only)
- Route data stored as static JSON files in `client/src/data/` directory
- Real-time simulation using interval-based position updates (2-second intervals)

**Geospatial Calculations**
- Haversine formula implementation for distance calculations between GPS coordinates
- Speed calculation based on distance traveled and time delta between positions
- Cumulative distance tracking throughout route progression
- Utility functions in `client/src/utils/speedCalculator.js`

### Backend Architecture

**Server Setup (Minimal)**
- **Express.js** server primarily serving the Vite-built frontend
- Development mode uses Vite middleware for HMR
- Production mode serves static files from `dist/public`
- API routes placeholder exists but currently unused (frontend-only application)

**Storage Layer (Placeholder)**
- In-memory storage implementation (`MemStorage` class) for user data
- Prepared for future database integration but not actively used
- User schema defined in `shared/schema.ts` with Drizzle ORM types

**Database Schema (Configured but Unused)**
- **Drizzle ORM** configured for PostgreSQL
- Schema defines users table with id, username, password fields
- Migration setup via `drizzle-kit` but no active database connection required
- Ready for future backend features requiring persistence

### Design System

**Typography**
- Primary font: Inter (UI elements, controls, labels)
- Monospace font: JetBrains Mono (coordinates, timestamps, technical data)
- Scale: lg (18px) for headings, sm (14px) for body, xs (12px) for data displays

**Layout & Spacing**
- Mobile-first responsive design
- Spacing scale: 2, 3, 4, 6, 8 (Tailwind units)
- Full viewport map with overlay panels
- Fixed positioning controls with z-index layering
- Compact, stackable metadata cards

**Color System**
- CSS custom properties for theme flexibility
- Semantic color tokens (background, foreground, primary, secondary, muted, accent, destructive)
- Border variants for different component states
- Shadow system for elevation and depth

**Component Patterns**
- Map-first interface with minimal chrome
- Progressive disclosure of technical metadata
- Immediate visual feedback for simulation state changes
- Information hierarchy favoring spatial efficiency

## External Dependencies

### Core Framework & Build
- **React 18** - UI framework
- **Vite** - Build tool and dev server with plugins for runtime error overlay, cartographer, dev banner (Replit-specific)
- **TypeScript** - Type checking (tsconfig configured but JSX used for components)

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library (Radix UI-based)
- **@radix-ui/** packages - Accessible component primitives (accordion, dialog, dropdown, select, tabs, toast, etc.)
- **class-variance-authority** - Variant styling utilities
- **lucide-react** - Icon library
- **Autoprefixer & PostCSS** - CSS processing

### Mapping & Geospatial
- **Leaflet** (v1.9.4) - Core mapping library
- **React-Leaflet** - React bindings for Leaflet
- OpenStreetMap tiles (via CDN)

### Data & State Management
- **TanStack Query** - Server state management (configured for future API integration)
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Form validation bridge

### Database & ORM (Configured)
- **Drizzle ORM** - TypeScript ORM for SQL databases
- **@neondatabase/serverless** - Neon serverless PostgreSQL driver
- **drizzle-zod** - Zod schema generation from Drizzle schemas
- **connect-pg-simple** - PostgreSQL session store (for future authentication)

### Development Tools
- **ESBuild** - JavaScript bundler for server code
- **tsx** - TypeScript execution for development
- **@replit/vite-plugin-*** - Replit-specific development enhancements

### Utility Libraries
- **date-fns** - Date manipulation
- **clsx & tailwind-merge** - Conditional CSS class utilities
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel component
- **nanoid** - Unique ID generation

### Deployment
- **Vercel** - Configured for deployment (vercel.json present)
- Static site generation with SPA routing fallback