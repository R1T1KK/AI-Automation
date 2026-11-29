import {
  MessageSquareText,
  CalendarCheck,
  ShoppingBag,
  TableProperties,
  Headphones,
  Utensils,
  Stethoscope,
  Scissors,
  Store,
  Wrench,
  MessageSquare,
} from 'lucide-react';

const iconMap = {
  MessageSquareText,
  CalendarCheck,
  ShoppingBag,
  TableProperties,
  Headphones,
  Utensils,
  Stethoscope,
  Scissors,
  Store,
  Wrench,
};

export default function IconMapper({ name, className = 'w-4 h-4' }) {
  const IconComponent = iconMap[name] || MessageSquare;
  return (
    <IconComponent className={className} strokeWidth={1.5} aria-hidden="true" />
  );
}
