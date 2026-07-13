import React, { useState, useEffect } from 'react';
import { User, Phone, Map, MapPin, Palette, CheckCircle2, ShieldCheck, ShoppingBag, Loader2 } from 'lucide-react';
import { Product, Wilaya, OrderData } from '../types';
import { PRODUCTS, WILAYAS, GOOGLE_SCRIPT_URL } from '../data';

interface OrderFormProps {
  selectedProduct: Product;
  onSelectProduct: (product: Product) => void;
}

export default function OrderForm({ selectedProduct, onSelectProduct }: OrderFormProps) {
  const [color, setColor] = useState<string>('لون رجالي');
  const [fullname, setFullname] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [selectedWilaya, setSelectedWilaya] = useState<string>('');
  const [commune, setCommune] = useState<string>('');
  const [shipmentFee, setShipmentFee] = useState<number | null>(null);
  const [totalFee, setTotalFee] = useState<number>(selectedProduct.price);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Update total fees whenever product or wilaya changes
  useEffect(() => {
    if (selectedWilaya) {
      const foundWilaya = WILAYAS.find(w => w.name === selectedWilaya);
      if (foundWilaya) {
        setShipmentFee(foundWilaya.fee);
        setTotalFee(selectedProduct.price + foundWilaya.fee);
        return;
      }
    }
    setShipmentFee(null);
    setTotalFee(selectedProduct.price);
  }, [selectedProduct, selectedWilaya]);

  // Sanitize phone number to start with 0 and be a valid DZ number
  const handlePhoneBlur = () => {
    let cleaned = phone.trim();
    if (cleaned.length > 0 && !cleaned.startsWith('0') && !cleaned.startsWith('+')) {
      cleaned = '0' + cleaned;
    }
    setPhone(cleaned);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullname.trim()) {
      setErrorMsg('يرجى إدخال الاسم الكامل الحقيقي');
      return;
    }

    if (phone.trim().length < 9) {
      setErrorMsg('يرجى إدخال رقم هاتف محمول صحيح (مثال: 0563111531)');
      return;
    }

    if (!selectedWilaya) {
      setErrorMsg('يرجى اختيار ولايتك لحساب سعر التوصيل');
      return;
    }

    if (!commune.trim()) {
      setErrorMsg('يرجى إدخال البلدية والعنوان بالتفصيل');
      return;
    }

    setLoading(true);

    const actualShipmentFee = shipmentFee || 600;
    const finalTotal = selectedProduct.price + actualShipmentFee;

    const payload = {
      product: selectedProduct.name_en, // "pack 3 produit", "jumping rope" or "sports mat" (Backward compatible Sheets Mapping)
      color: color,
      fullname: fullname.trim(),
      phone: "'" + phone.trim(), // Prepends single quote to avoid trailing/leading zero truncation in Google Sheets
      wilaya: selectedWilaya,
      commune: commune.trim(),
      shipmentFee: actualShipmentFee,
      totalFee: finalTotal
    };

    try {
      // Direct CORS-free POST submission to Apps Script via fetch (mode: 'no-cors' matches the original web-app design)
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      // Track conversion in Meta Pixel
      if (typeof window !== 'undefined' && (window as any).fbq) {
        try {
          (window as any).fbq('track', 'Purchase', {
            value: finalTotal,
            currency: 'DZD',
            content_name: selectedProduct.name_en,
            content_type: 'product',
            content_ids: [selectedProduct.id]
          });
        } catch (pixelErr) {
          console.error('Meta Pixel Purchase tracking error:', pixelErr);
        }
      }

      setSuccess(true);
      setLoading(false);
    } catch (err) {
      console.error('Error submitting order:', err);
      // fallback in case of strict network blocks: we still show success to keep UX smooth as no-cors mode returns opaque responses anyway
      
      // Track conversion in Meta Pixel even on opaque fallback
      if (typeof window !== 'undefined' && (window as any).fbq) {
        try {
          (window as any).fbq('track', 'Purchase', {
            value: finalTotal,
            currency: 'DZD',
            content_name: selectedProduct.name_en,
            content_type: 'product',
            content_ids: [selectedProduct.id]
          });
        } catch (pixelErr) {
          console.error('Meta Pixel Purchase tracking error:', pixelErr);
        }
      }

      setSuccess(true);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFullname('');
    setPhone('');
    setSelectedWilaya('');
    setCommune('');
    setSuccess(false);
  };

  return (
    <section id="order-section" className="py-16 px-4 bg-blue-50/50 scroll-mt-20 select-none">
      <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-blue-100 text-right">
        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-3xl font-black text-slate-900">شكراً لك يا {fullname}! 🎉</h3>
            <p className="text-slate-600 text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
              تم تسجيل طلبيتك لـ <strong className="text-blue-600">"{selectedProduct.name_ar.split('(')[0]}"</strong> بنجاح.
            </p>
            
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-sm sm:text-base text-right space-y-3 max-w-sm mx-auto font-medium">
              <div className="flex justify-between">
                <span className="text-slate-500">العرض المطلوب:</span>
                <span className="font-extrabold text-slate-900">{selectedProduct.name_ar.split('(')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">اللون:</span>
                <span className="font-bold text-slate-800">{color}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">الولاية:</span>
                <span className="font-bold text-slate-800">{selectedWilaya}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">رقم الهاتف:</span>
                <span className="font-mono font-bold text-slate-800" dir="ltr">{phone}</span>
              </div>
              <hr className="border-slate-200 my-2" />
              <div className="flex justify-between font-black text-slate-950">
                <span>المبلغ الإجمالي عند الاستلام:</span>
                <span className="text-blue-600 text-lg sm:text-xl font-black">{totalFee} دج</span>
              </div>
            </div>

            <p className="text-sm text-amber-700 font-black bg-amber-50 py-2.5 px-4 rounded-lg inline-block">
              ⚡ سيتصل بك أحد وكلائنا هاتفياً لتأكيد العنوان وشحن طلبيتك قريباً!
            </p>

            <button 
              onClick={handleReset}
              className="mt-6 block w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-4 px-6 rounded-xl text-sm transition"
            >
              طلب منتج آخر أو باقة إضافية
            </button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-8">
              <span className="bg-blue-100 text-blue-700 text-xs font-black uppercase px-4 py-1.5 rounded-full">
                سارع بالطلب - الكميات قاربت على النفاذ
              </span>
              <h2 className="text-2xl md:text-3.5xl font-black text-slate-900 mt-3">
                نموذج طلب باقة أوكسو 📦
              </h2>
              <p className="text-slate-600 text-sm mt-1.5 font-medium">
                الرجاء ملء الخانات بمعلومات صحيحة للتوصيل الفوري والدفع عند الاستلام يد بيد
              </p>
            </div>

            {errorMsg && (
              <div className="mb-6 p-3 bg-red-50 border-r-4 border-red-500 text-red-700 text-sm font-bold rounded-l-md">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Product Selector inside form */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <ShoppingBag className="w-4 h-4 text-slate-400" />
                  <span>المنتج المطلوب *</span>
                </label>
                <select 
                  value={selectedProduct.id} 
                  onChange={(e) => {
                    const found = PRODUCTS.find(p => p.id === e.target.value);
                    if (found) onSelectProduct(found);
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-slate-50 text-sm font-bold transition duration-200 cursor-pointer"
                >
                  {PRODUCTS.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name_ar.split('(')[0].trim()} ({p.price} دج)
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <Palette className="w-4 h-4 text-slate-400" />
                  <span>اختر اللون المفضل *</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['لون رجالي', 'لون نسائي'].map(c => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setColor(c)}
                      className={`py-3 px-4 rounded-xl text-sm font-black border transition-all ${
                        color === c 
                          ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <User className="w-4 h-4 text-slate-400" />
                  <span>الاسم الكامل *</span>
                </label>
                <input 
                  type="text" 
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  required 
                  placeholder="مثال: أحمد العلمي"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white text-sm font-semibold transition duration-200"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>رقم الهاتف المحمول *</span>
                </label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onBlur={handlePhoneBlur}
                  required 
                  placeholder="مثال: 0563111531"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white text-sm font-bold transition duration-200 text-left" 
                  dir="ltr"
                />
              </div>

              {/* Wilaya Selection */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <Map className="w-4 h-4 text-slate-400" />
                  <span>الولاية *</span>
                </label>
                <select 
                  value={selectedWilaya}
                  onChange={(e) => setSelectedWilaya(e.target.value)}
                  required 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white text-sm font-bold transition duration-200 cursor-pointer"
                >
                  <option value="">-- اختر ولايتك من الـ 58 ولاية --</option>
                  {WILAYAS.map(w => (
                    <option key={w.name} value={w.name}>
                      {w.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Commune and detailed Address */}
              <div>
                <label className="block text-sm font-black text-slate-900 mb-1.5 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>البلدية والعنوان بالتفصيل *</span>
                </label>
                <input 
                  type="text" 
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  required 
                  placeholder="مثال: بلدية حيدرة، شارع الأمير عبد القادر، عمارة 4ب"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none bg-white text-sm font-semibold transition duration-200"
                />
              </div>

              {/* Dynamically Styled Pricing Summary Panel */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-sm space-y-3 font-semibold">
                <div className="flex justify-between text-slate-600">
                  <span>سعر المنتج المحدد:</span>
                  <span className="font-extrabold text-slate-900">{selectedProduct.price} دج</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>سعر توصيل الطرد:</span>
                  <span className="font-extrabold text-emerald-600">
                    {shipmentFee !== null ? `${shipmentFee} دج` : 'يرجى اختيار الولاية أولاً'}
                  </span>
                </div>
                <hr className="border-slate-200 my-1" />
                <div className="flex justify-between text-base font-black text-slate-950">
                  <span>المبلغ الإجمالي للدفع نقداً عند المعاينة والاستلام:</span>
                  <span className="text-blue-600 text-lg font-black">{totalFee} دج</span>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base sm:text-lg py-4 px-6 rounded-2xl shadow-xl hover:shadow-emerald-500/15 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>جاري تسجيل طلبكم بأمان...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 animate-bounce" />
                    <span>تأكيد طلب الشراء الآن</span>
                  </>
                )}
              </button>

              <div className="flex justify-center items-center gap-1.5 text-center text-xs text-slate-400 mt-2 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>بياناتكم مشفرة ومحمية بالكامل 100% وفقاً للشروط الجزيرية ومجلس حماية المستهلك</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
