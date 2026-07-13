import { Check, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface ProductSelectorProps {
  selectedProduct: Product;
  onSelectProduct: (product: Product) => void;
}

export default function ProductSelector({ selectedProduct, onSelectProduct }: ProductSelectorProps) {
  return (
    <section className="py-16 px-4 bg-white select-none" id="offers-section">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-base font-black px-6 py-2.5 rounded-full shadow-lg shadow-emerald-500/20 uppercase tracking-wide animate-pulse">
            <Star className="w-5 h-5 fill-white text-white" />
            <span>اختر العرض المناسب لك</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
            تسوّق عروض <span className="text-blue-600">أوكسو OXO</span> الحصرية بالجزائر
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            انقر على المنتج المفضل لديك لتحديده تلقائياً في نموذج الطلب أسفل الصفحة. الدفع نقداً عند الاستلام مع ضمان كامل!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRODUCTS.map((prod) => {
            const isSelected = selectedProduct.id === prod.id;
            return (
              <div
                key={prod.id}
                onClick={() => {
                  onSelectProduct(prod);
                  const el = document.getElementById('order-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`group rounded-3xl border transition-all duration-300 relative flex flex-col justify-between overflow-hidden cursor-pointer ${
                  isSelected 
                    ? 'border-blue-600 shadow-xl bg-slate-50/50 scale-[1.03]' 
                    : 'border-slate-200 hover:border-slate-300 hover:shadow-md bg-white'
                }`}
              >
                {/* Visual Accent for pack or specific items */}
                {prod.id === 'pack' && (
                  <div className="bg-amber-500 text-slate-950 font-black text-xs sm:text-sm text-center py-2 absolute top-0 left-0 right-0 tracking-wider">
                    أفضل باقة موفرة والأكثر مبيعاً! ⭐
                  </div>
                )}

                <div className={`p-6 ${prod.id === 'pack' ? 'pt-12' : ''}`}>
                  {/* Badge */}
                  {prod.badge_ar && (
                    <span className="inline-block bg-blue-100 text-blue-800 text-sm sm:text-base font-black px-4.5 py-2 rounded-full mb-4.5 shadow-sm">
                      {prod.badge_ar}
                    </span>
                  )}

                  <h3 className="text-xl font-black text-slate-900 leading-snug mb-3 group-hover:text-blue-600 transition-colors">
                    {prod.name_ar}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4 min-h-[72px] line-clamp-3">
                    {prod.description_ar}
                  </p>

                  {/* Pricing Display */}
                  <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-slate-400 line-through text-sm font-bold" dir="ltr">{prod.oldPrice} دج</span>
                      <span className="text-sm text-slate-500 font-medium">السعر المخفض:</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-red-600 text-xs sm:text-sm font-black bg-red-50 px-2.5 py-1 rounded">
                        وفر {prod.oldPrice - prod.price} دج!
                      </span>
                      <span className="text-3xl font-black text-blue-600" dir="ltr">
                        {prod.price} <span className="text-sm font-bold">دج</span>
                      </span>
                    </div>
                  </div>

                  {/* Highlights Bullets */}
                  <ul className="space-y-3 text-right">
                    {prod.items_ar.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                        <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <button
                    className={`w-full py-4 px-4 rounded-2xl text-sm font-black transition-all duration-300 flex items-center justify-center gap-2 ${
                      isSelected 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/15 hover:bg-blue-700' 
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>{isSelected ? 'تم تحديد هذا العرض' : 'اطلب هذا العرض الآن'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
