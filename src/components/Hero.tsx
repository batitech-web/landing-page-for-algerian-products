import { Award, ShieldCheck, Truck, ArrowDown } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface HeroProps {
  selectedProduct: Product;
  onSelectProduct: (product: Product) => void;
}

export default function Hero({ selectedProduct, onSelectProduct }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white py-12 md:py-20 px-4 overflow-hidden select-none">
      {/* Dynamic Background Image overlay with transparency */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=30&w=1200')] bg-cover bg-center opacity-10 pointer-events-none"
      ></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <span className="bg-blue-500/10 text-blue-400 border border-blue-500/30 text-sm font-black px-4 py-2 rounded-full inline-block mb-4 tracking-wider animate-pulse">
          🔥 عروض إطلاق حصرية - متوفرة الآن بالجزائر
        </span>
        
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          صالة رياضية كاملة في بيتك مع <span className="text-blue-500 text-stroke-sm">أوكسو OXO</span>
        </h1>
        
        <p className="text-slate-200 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
          سواء كنت تريد باقتنا المتكاملة الموفرة أو تبحث عن منتج مخصص، نحن نوفر لك أفضل المعدات الرياضية المنزلية. جودة تضمن سلامة مفاصلك وتحفزك يومياً.
        </p>

        {/* Dynamic Display of Current Selection Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 rounded-full px-5 py-2.5 mb-8 text-sm sm:text-base font-bold shadow-inner">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
          <span>العرض المحدد حالياً:</span>
          <span className="text-blue-400 font-extrabold">{selectedProduct.name_ar}</span>
        </div>

        {/* Hero Interactive Selector Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {PRODUCTS.map((prod) => {
            const isSelected = selectedProduct.id === prod.id;
            return (
              <div
                key={prod.id}
                onClick={() => {
                  onSelectProduct(prod);
                  // smooth scroll to order section
                  const el = document.getElementById('order-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`relative group bg-slate-900/60 rounded-2xl p-4 border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between ${
                  isSelected 
                    ? 'border-blue-500 shadow-xl shadow-blue-500/10 bg-slate-800/50 scale-102 transform' 
                    : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/30'
                }`}
              >
                <div>
                  <div className="aspect-video rounded-xl overflow-hidden relative mb-3 bg-slate-950">
                    <img 
                      src={prod.image} 
                      alt={prod.name_ar} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                    
                    {/* Floating Badge inside the image top-left so it doesn't overlap text or get hidden */}
                    {prod.badge_ar && (
                      <span className={`absolute top-2 left-2 text-xs sm:text-sm font-black px-3 py-1.5 rounded shadow-md z-10 ${
                        prod.id === 'pack' 
                          ? 'bg-amber-500 text-slate-950' 
                          : 'bg-blue-600 text-white'
                      }`}>
                        {prod.badge_ar}
                      </span>
                    )}

                    {/* Floating Price inside image */}
                    <div className="absolute bottom-2 right-2 bg-blue-600 text-white font-black text-sm px-3 py-1 rounded-md z-10">
                      {prod.price} دج
                    </div>
                  </div>

                  <h3 className="font-extrabold text-base text-white text-right mb-1.5 group-hover:text-blue-400 transition-colors">
                    {prod.id === 'pack' ? '📦 ' : '⚡ '}{prod.name_ar.split('(')[0].trim()}
                  </h3>
                  
                  {prod.subtitle_ar && (
                    <p className="text-slate-300 text-sm text-right mt-1.5 leading-relaxed font-medium">
                      {prod.subtitle_ar}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/50">
                  <div className="flex justify-between items-center" dir="ltr">
                    <span className="text-slate-500 line-through text-sm font-semibold">{prod.oldPrice} DA</span>
                    <span className="text-green-500 font-black text-base">{prod.price} DA</span>
                  </div>
                  <button
                    className={`mt-3 w-full py-2.5 px-4 rounded-xl text-sm font-black transition-all duration-300 ${
                      isSelected 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {isSelected ? 'تم الاختيار - اطلب الآن' : 'اختر هذا العرض'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* High-quality trust Badges */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto text-center mb-10">
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col items-center justify-center">
            <Truck className="w-6 h-6 text-blue-500 mb-1" />
            <p className="text-xs sm:text-sm font-black text-slate-200">توصيل لـ 58 ولاية</p>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col items-center justify-center">
            <Award className="w-6 h-6 text-blue-500 mb-1" />
            <p className="text-xs sm:text-sm font-black text-slate-200">الدفع عند الاستلام</p>
          </div>
          <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-blue-500 mb-1" />
            <p className="text-xs sm:text-sm font-black text-slate-200">حق المعاينة قبل الدفع</p>
          </div>
        </div>

        <div className="flex justify-center">
          <a
            href="#order-section"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-4 rounded-full text-base sm:text-lg shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
          >
            <span>انتقل مباشرة لتأكيد الطلب</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
