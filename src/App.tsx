import { useState } from 'react';
import { Product } from './types';
import { PRODUCTS } from './data';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSelector from './components/ProductSelector';
import ProductDetails from './components/ProductDetails';
import Reviews from './components/Reviews';
import OrderForm from './components/OrderForm';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import { ShoppingCart } from 'lucide-react';

export default function App() {
  // Default selected product is 'pack' (pack of 3) as per conversion optimization
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      <div>
        {/* Urgent Announcement & Countdown Ticker */}
        <AnnouncementBar />

        {/* Global Navigation Header */}
        <Header />

        {/* Dynamic Hero Area */}
        <Hero 
          selectedProduct={selectedProduct} 
          onSelectProduct={setSelectedProduct} 
        />

        {/* Interactive Offering Selector Grid */}
        <ProductSelector 
          selectedProduct={selectedProduct} 
          onSelectProduct={setSelectedProduct} 
        />

        {/* Product Details Breakdown (Copy preservation) */}
        <ProductDetails />

        {/* Algerian Social Proof Testimonials */}
        <Reviews />

        {/* Interactive Order Form & Dynamic Freight Rates */}
        <OrderForm 
          selectedProduct={selectedProduct} 
          onSelectProduct={setSelectedProduct} 
        />
      </div>

      {/* Global Interactive Footer */}
      <Footer />

      {/* Dynamic Floating WhatsApp Assistant */}
      <WhatsAppButton selectedProduct={selectedProduct} />

      {/* Sticky Bottom Call-to-Action for Mobile Screens */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-slate-200 z-35 sm:hidden flex justify-between items-center gap-4 shadow-2xl">
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-bold leading-none">العرض المحدد حالياً:</p>
          <p className="text-xs font-black text-slate-900 mt-1 truncate max-w-[150px]">
            {selectedProduct.name_ar.split('(')[0]}
          </p>
          <p className="text-sm font-extrabold text-blue-600 font-mono mt-0.5">
            {selectedProduct.price} دج
          </p>
        </div>
        
        <a
          href="#order-section"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3 px-6 rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/10 active:scale-95 transition"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>اطلب الآن</span>
        </a>
      </div>
    </div>
  );
}
