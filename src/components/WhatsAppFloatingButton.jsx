import { MessageCircle } from 'lucide-react';
import { siteConfig, trackCtaClick } from '../data/siteConfig';

export default function WhatsAppFloatingButton() {
  const { whatsappNumber, whatsappMessage } = siteConfig.contact;
  if (!whatsappNumber) return null;

  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage || 'Hi'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaClick('whatsapp_floating_click', 'Floating WhatsApp Button')}
      aria-label="Chat with Fair Aircon WhatsApp AI Agent"
      title="Test WhatsApp AI Agent"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 min-h-[48px] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#090b10] font-medium text-sm shadow-lg shadow-black/35 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eef0f5]"
    >
      <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline">Test WhatsApp Bot</span>
    </a>
  );
}
