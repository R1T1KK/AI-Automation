import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function setMetaTag(selector, content) {
  const el = document.querySelector(selector);
  if (el && content) {
    el.setAttribute('content', content);
  }
}

export default function PageHead({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.agencyName}`
      : `${siteConfig.agencyName} — Automate Your Business. Grow Smarter.`;

    document.title = fullTitle;

    if (description) {
      setMetaTag('meta[name="description"]', description);
      setMetaTag('meta[property="og:description"]', description);
      setMetaTag('meta[name="twitter:description"]', description);
    }

    setMetaTag('meta[property="og:title"]', fullTitle);
    setMetaTag('meta[name="twitter:title"]', fullTitle);
  }, [title, description]);

  return null;
}
