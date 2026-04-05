'use client';

import { MessageCircle } from 'lucide-react';
import { formatWhatsAppLink, generateWhatsAppMessage } from '@/lib/utils';

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  className?: string;
}

export function WhatsAppButton({ 
  phone = '+1234567890', 
  message = 'Hello, I need medical consultation',
  className = ''
}: WhatsAppButtonProps) {
  const whatsappUrl = formatWhatsAppLink(phone, message);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-20 right-4 z-50 flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-600 transition-colors ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-medium">WhatsApp</span>
    </a>
  );
}

export function FloatingWhatsAppButton({
  phone = '+1234567890',
  name = '',
  country = '',
  disease = '',
}: {
  phone?: string;
  name?: string;
  country?: string;
  disease?: string;
}) {
  const message = name || country || disease
    ? generateWhatsAppMessage(name || 'there', country || 'your country', disease || 'medical consultation')
    : 'Hello, I need medical consultation';

  const whatsappUrl = formatWhatsAppLink(phone, message);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </a>
  );
}