import { Phone, CheckSquare } from 'lucide-react';
import { TELEPHONE_NUMBER } from '../data';
import logoImg from '../assets/images/store_logo_1783716220566.jpg';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-slate-100 select-none">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="h-11 rounded-lg overflow-hidden flex items-center justify-center bg-black p-0.5 border border-slate-950 shadow">
            <img 
              src={logoImg} 
              alt="OXO Algerie" 
              className="h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight hidden xs:block">OXO algerie</span>
        </div>
        
        <div className="flex items-center gap-3">
          <a 
            href={`tel:${TELEPHONE_NUMBER}`} 
            className="flex items-center gap-2 text-slate-700 font-bold text-sm bg-slate-100 hover:bg-slate-200 py-2 px-3.5 rounded-full transition duration-300"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          >
            <Phone className="w-4 h-4 text-blue-600 fill-blue-600" />
            <span className="hidden sm:inline font-mono">0563 11 15 31</span>
            <span className="sm:hidden font-mono text-xs">اتصل بنا</span>
          </a>
          
          <a 
            href="#order-section" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-black py-2 px-5 rounded-full text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95 flex items-center gap-1.5"
          >
            <CheckSquare className="w-4 h-4" />
            <span>اطلب الآن</span>
          </a>
        </div>
      </div>
    </header>
  );
}
