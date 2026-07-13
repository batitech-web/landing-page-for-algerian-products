import { useState, useEffect } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../data';

interface WhatsAppButtonProps {
  selectedProduct: Product;
}

export default function WhatsAppButton({ selectedProduct }: WhatsAppButtonProps) {
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    // Show tooltip alert periodically to catch user's eye without being intrusive
    const interval = setTimeout(() => {
      setShowTooltip(prev => !prev);
    }, 8000);
    return () => clearTimeout(interval);
  }, [selectedProduct]);

  // Dynamic WhatsApp message that updates depending on what they have selected!
  const textMessage = encodeURIComponent(
    `مرحباً OXO algerie، أريد طلب ${selectedProduct.name_ar.split('(')[0].trim()} بسعر ${selectedProduct.price} دج. يرجى توجيهي لإكمال الطلب.`
  );
  
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${textMessage}`;

  return (
    <div className="fixed max-sm:bottom-24 bottom-6 right-6 z-50 flex flex-col items-end select-none">
      {showTooltip && (
        <div className="bg-white text-slate-900 text-[11px] font-black py-2 px-3.5 rounded-2xl shadow-xl mb-2.5 border border-slate-100 flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
          <span>خدمة العملاء متصلة الآن 💬</span>
        </div>
      )}

      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="relative group bg-[#25D366] hover:bg-[#20ba5a] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        title="استفسار سريع عبر واتساب"
      >
        {/* Animated radar rings for call-to-action */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ring"></span>
        
        {/* Crisp Custom Inline WhatsApp SVG Icon */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-8 h-8 fill-current relative z-10" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.743.002-2.602-1.01-5.05-2.85-6.892C16.637 2.128 14.191.934 11.59.934c-5.444 0-9.866 4.372-9.87 9.748 0 1.638.483 3.242 1.402 4.67l-.955 3.486 3.568-.936zM17.507 14.3c-.324-.162-1.92-.949-2.219-1.057-.297-.108-.514-.162-.73.162-.216.324-.838 1.057-1.026 1.274-.188.217-.378.243-.702.081-.324-.162-1.372-.505-2.613-1.613-.966-.862-1.617-1.927-1.806-2.25-.188-.324-.02-.5-.182-.661-.146-.146-.324-.378-.486-.568-.162-.189-.217-.324-.324-.54-.108-.217-.054-.405-.027-.568.027-.162.217-.513.324-.675.108-.162.144-.27.216-.405.072-.135.036-.253-.018-.361-.054-.108-.514-1.242-.703-1.694-.184-.445-.386-.384-.53-.392-.137-.007-.295-.008-.453-.008-.158 0-.415.059-.632.292-.217.234-.828.81-.828 1.977 0 1.166.848 2.292.966 2.454.118.162 1.668 2.547 4.043 3.572.565.244 1.006.39 1.35.498.568.18 1.084.155 1.492.094.455-.068 1.92-.786 2.19-1.505.27-.719.27-1.335.189-1.464-.081-.13-.297-.203-.621-.365z"/>
        </svg>
      </a>
    </div>
  );
}
