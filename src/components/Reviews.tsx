import { Star, ShieldCheck } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  return (
    <section className="py-16 px-4 bg-white select-none" id="reviews-section">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-black text-center text-slate-900 mb-12">
          آراء عملائنا الكرام في <span className="text-blue-600">الجزائر</span> ⭐⭐⭐⭐⭐
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, index) => (
            <div 
              key={index} 
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 text-amber-500 mb-3" dir="ltr">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4 text-right font-medium">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-200/50">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-extrabold text-base">
                  {rev.name.charAt(0)}
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-sm sm:text-base text-slate-950">
                    {rev.name} - {rev.city}
                  </p>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 fill-emerald-50" />
                    <span>مشتري موثق بالجزائر</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
