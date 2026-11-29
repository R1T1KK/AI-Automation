import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHead from '../components/PageHead';

export default function NotFound() {
  return (
    <>
      <PageHead title="Page Not Found" description="The requested page could not be found." />
      <section className="py-28 sm:py-36">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-violet-400">
            404
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Page Not Found
          </h1>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-8 btn-primary-gradient inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}

