import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function PageHead({ title, description }) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${siteConfig.agencyName}`
      : `${siteConfig.agencyName} — Automate Your Business. Grow Smarter.`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
