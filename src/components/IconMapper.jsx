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
  Sparkles,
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

export default function IconMapper({ name, className = 'w-5 h-5' }) {
  const IconComponent = iconMap[name] || Sparkles;
  return <IconComponent className={className} aria-hidden="true" />;
}

