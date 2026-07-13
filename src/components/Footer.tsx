import { Phone, CheckCircle, Globe } from 'lucide-react';
import { TELEPHONE_NUMBER } from '../data';
import logoImg from '../assets/images/store_logo_1783716220566.jpg';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 text-center border-t border-slate-900 pb-24 md:pb-12 select-none">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex justify-center items-center gap-2">
          <div className="h-12 rounded-lg overflow-hidden flex items-center justify-center bg-black p-0.5 border border-slate-900 shadow">
            <img 
              src={logoImg} 
              alt="OXO Algerie Logo" 
              className="h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-extrabold text-white text-base">OXO algerie</span>
        </div>
        
        <p className="text-xs sm:text-sm text-slate-300">
          للاستفسار المباشر ومتابعة الطلبيات، اتصل بنا على: {' '}
          <a 
            href={`tel:${TELEPHONE_NUMBER}`} 
            className="text-white font-bold hover:text-blue-400 transition" 
            style={{ direction: 'ltr', unicodeBidi: 'isolate', display: 'inline-block' }}
          >
            0563 11 15 31
          </a>
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-[11px] font-bold text-slate-500 py-3">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>توصيل سريع وآمن لـ 58 ولاية</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>الدفع يد بيد بعد معاينة جودة المنتج</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span>منتجات OXO الرياضية الأصلية بالجزائر</span>
          </div>
        </div>

        <p className="text-[10px] max-w-md mx-auto text-slate-600 leading-relaxed">
          © 2026 OXO algerie. جميع الحقوق محفوظة لمتجر أوكسو الجزائر. الدفع عند الاستلام متاح ومكفول لجميع الولايات الجزائرية.
        </p>
      </div>
    </footer>
  );
}
