import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import IconMapper from './IconMapper';

export default function ServiceCard({ service }) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col h-full group">
      <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/20 group-hover:text-violet-300 transition-colors">
        <IconMapper name={service.iconName} className="w-5 h-5" />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-white">
        {service.title}
      </h3>

      <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
        {service.shortDesc}
      </p>

      <ul className="mt-5 space-y-2.5 flex-1">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300">
            <Check
              className="w-4 h-4 text-blue-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 pt-5 border-t border-slate-800/80">
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
        >
          Learn more
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

