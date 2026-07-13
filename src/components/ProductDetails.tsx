import { CheckCircle2, ShieldAlert } from 'lucide-react';

export default function ProductDetails() {
  return (
    <section className="py-16 px-4 bg-slate-50 select-none" id="details-section">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-black text-center text-slate-900 mb-12">
          مواصفات ومميزات <span className="text-blue-600">باقة OXO الرياضية</span> بالتفصيل
        </h2>

        <div className="space-y-12">
          {/* Mat detail */}
          <div className="md:flex md:items-center gap-8 bg-white rounded-3xl p-6 md:p-10 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="md:w-2/5 flex-shrink-0">
              <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&q=80&w=800" 
                  alt="بساط رياضي عالي الأداء 170x60 سم" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:w-3/5 text-right mt-6 md:mt-0">
              <div className="inline-block bg-blue-50 text-blue-600 text-sm font-black px-3.5 py-1.5 rounded-full mb-3">
                القطعة الأساسية المتميزة
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3">
                البساط الرياضي عالي الأداء - درع مفاصلك المتين
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
                لا غنى عنه في التمارين المنزلية! هذا البساط مصمم بسمك مثالي <strong className="text-slate-900 font-extrabold">1 سم</strong> كاملة وبكثافة عالية جداً ليكون ممتصاً ممتازاً للصدمات لسلامة ركبتيك، يديك ومرفقيك أثناء تمارين الضغط، اليوغا والبطن.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm font-semibold">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>الأبعاد: <strong>170 سم × 60 سم</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>السماكة: <strong>1 سم ممتص للصدمات</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>السطح: <strong>مقاوم تماماً للانزلاق</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>الخامة: <strong>NBR صحي وصديق للبيئة</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Rope detail */}
          <div className="md:flex md:items-center gap-8 bg-white rounded-3xl p-6 md:p-10 shadow-md hover:shadow-lg transition-shadow duration-300 flex-row-reverse">
            <div className="md:w-2/5 flex-shrink-0">
              <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800" 
                  alt="حبل قفز ذكي بعداد رقمي" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:w-3/5 text-right mt-6 md:mt-0">
              <div className="inline-block bg-blue-50 text-blue-600 text-sm font-black px-3.5 py-1.5 rounded-full mb-3">
                تكنولوجيا التدريب الذكي
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3">
                حبل قفز رقمي بعداد ذكي - مدربك في جيبك
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
                تابع تقدّمك الكارديو بدقة مذهلة. المقبض مزود بـ <strong className="text-slate-900 font-extrabold">شاشة LCD مدمجة</strong> تقوم بحساب تلقائي دقيق: لعدد القفزات المكتملة والسعرات الحرارية المحروقة. وداعاً للعد الذهني وركز جهودك بالكامل على التدريب!
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm font-semibold">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>شاشة <strong>LCD مقاومة للعرق</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>محامل كروية <strong>دوران سريع 360°</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>سلك فولاذي <strong>مغلف بـ PVC متين</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>طول <strong>قابل للتعديل بسهولة</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Water bottle detail */}
          <div className="md:flex md:items-center gap-8 bg-white rounded-3xl p-6 md:p-10 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="md:w-2/5 flex-shrink-0">
              <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden shadow-inner">
                <img 
                  src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800" 
                  alt="قارورة مياه رياضية هدية" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="md:w-3/5 text-right mt-6 md:mt-0">
              <div className="inline-block bg-amber-50 text-amber-800 text-sm font-black px-3.5 py-1.5 rounded-full mb-3">
                هدية مجانية مميزة (مع باقة 3 في 1)
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3">
                قارورة مياه رياضية متميزة - الحفاظ على الترطيب
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
                الترطيب الصحيح أثناء التدريب الرياضي هو السر خلف الاستمرارية وتحسين النشاط البدني. قارورة عملية خفيفة الوزن ومصنوعة من مواد صحية، وتأتي مجاناً كهدية عند طلب الباقة الكاملة الموفرة.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm font-semibold">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>بلاستيك آمن تماماً <strong>خالي من BPA</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>سعة <strong>مثالية للتمرين (700 مل)</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>مكبس فتح <strong>سريع بيد واحدة</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>عروة <strong>حمل متينة للتنقل المريح</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
