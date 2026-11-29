import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHead from '../components/PageHead';

export default function NotFound() {
  return (
    <>
      <PageHead title="Page Not Found" description="The requested page could not be found." />
      <section className="py-24 sm:py-32">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="font-mono text-xs text-[#34b27b]">404</p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-medium text-[#eef0f5]">
            Page not found
          </h1>
          <p className="mt-3 text-[#a3a9b8] text-sm sm:text-base">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="mt-8 btn-primary inline-flex items-center gap-2 px-5 min-h-[44px] rounded-lg text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
