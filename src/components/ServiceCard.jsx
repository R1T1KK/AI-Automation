import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import IconMapper from './IconMapper';

export default function ServiceCard({ service }) {
  return (
    <div className="surface-card surface-card-hover rounded-xl p-6 flex flex-col h-full group">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 flex items-center justify-center text-[#a3a9b8] shrink-0">
          <IconMapper name={service.iconName} className="w-[18px] h-[18px]" />
        </div>
        <h3 className="text-lg font-medium text-[#eef0f5]">
          {service.title}
        </h3>
      </div>

      <p className="mt-3 text-sm text-[#a3a9b8] leading-relaxed">
        {service.shortDesc}
      </p>

      <ul className="mt-5 space-y-2 flex-1">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#eef0f5]">
            <Check
              className="w-4 h-4 text-[#7a8296] shrink-0 mt-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-4 border-t border-[#eef0f5]/8">
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-medium text-[#eef0f5] hover:text-[#34b27b] transition-colors duration-150"
        >
          Learn more
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
