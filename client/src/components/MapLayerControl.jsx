import { Layers, Map as MapIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function MapLayerControl({ currentLayer, onLayerChange }) {
  const layers = [
    { id: 'street', name: 'Street Map', icon: <MapIcon className="w-4 h-4" /> },
    { id: 'satellite', name: 'Satellite', icon: <Layers className="w-4 h-4" /> },
  ];

  return (
    <div className="absolute top-4 left-4 z-[1000]">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="secondary"
            size="icon"
            className="shadow-lg"
            data-testid="button-map-layers"
          >
            <Layers className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {layers.map((layer) => (
            <DropdownMenuItem
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              className="flex items-center gap-2 cursor-pointer"
              data-testid={`menu-item-${layer.id}`}
            >
              {layer.icon}
              <span>{layer.name}</span>
              {currentLayer === layer.id && (
                <span className="ml-auto text-primary">✓</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}