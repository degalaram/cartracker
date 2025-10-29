import { Bus, Car, Truck } from 'lucide-react';

const iconMap = {
  Bus: Bus,
  Car: Car,
  Truck: Truck,
};

export function VehicleIcon({ iconType, className, ...props }) {
  const IconComponent = iconMap[iconType] || Car;
  return <IconComponent className={className} {...props} />;
}

export function getVehicleIconComponent(iconType) {
  return iconMap[iconType] || Car;
}
