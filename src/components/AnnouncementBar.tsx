import { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

export default function AnnouncementBar() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    // Standard daily countdown behavior
    const initialSeconds = 23 * 3600 + 59 * 60 + 59;
    let secondsLeft = initialSeconds;

    const interval = setInterval(() => {
      if (secondsLeft <= 0) {
        secondsLeft = initialSeconds; // reset cycle
      } else {
        secondsLeft--;
      }

      const h = Math.floor(secondsLeft / 3600);
      const m = Math.floor((secondsLeft % 3600) / 60);
      const s = secondsLeft % 60;

      setTimeLeft({
        hours: h,
        minutes: m,
        seconds: s,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-blue-600 text-white text-center py-2.5 px-4 text-xs md:text-sm font-black flex flex-col sm:flex-row justify-center items-center gap-2 select-none relative overflow-hidden">
      <div className="flex items-center gap-1.5 z-10">
        <Flame className="w-4 h-4 text-amber-300 animate-bounce fill-amber-300" />
        <span>عرض إطلاق خاص! التوصيل متوفر لـ 58 ولاية + الدفع عند الاستلام مع حق معاينة المنتج قبل الدفع!</span>
      </div>
      <div className="flex items-center gap-2 font-mono text-secondary-900 bg-white/25 px-2.5 py-0.5 rounded-full text-xs font-bold z-10" dir="ltr">
        <span>ينتهي العرض خلال:</span>
        <span className="bg-slate-900 text-white px-2 py-0.5 rounded text-xs font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>:
        <span className="bg-slate-900 text-white px-2 py-0.5 rounded text-xs font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>:
        <span className="bg-slate-900 text-white px-2 py-0.5 rounded text-xs font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
      </div>
      <div className="absolute inset-0 bg-white/10 animate-shimmer pointer-events-none"></div>
    </div>
  );
}
