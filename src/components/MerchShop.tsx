import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Trash2, 
  X, 
  ChevronRight, 
  CreditCard, 
  Check, 
  Sparkles, 
  ShoppingCart, 
  Info,
  Truck,
  Lock,
  ShieldCheck,
  Shirt,
  GlassWater,
  Tag
} from 'lucide-react';
import { MerchItem, CartItem, Language } from '../types';
import { translations } from '../constants/translations';

// Pre-defined set of beautiful, branded merchandise products
const MERCH_CATALOGUE: MerchItem[] = [
  {
    id: 'm1',
    name: 'Atzengold "Kutscher" 5-Panel Cap',
    price: 24.90,
    promoPrice: 22.00,
    image: 'cap',
    description: 'Black water-resistant organic canvas with custom gold stenciled "Atzengold" raw embroidery. Flat brim style.',
    category: 'Accessory',
    inStock: true
  },
  {
    id: 'm5',
    name: 'Atzen-Shirt "Classic Gold"',
    price: 29.90,
    image: 'shirt',
    description: '100% fine organic ring-spun combed cotton. High-comfort heavyweight streetwear fit featuring the iconic stenciled gold brand crest.',
    category: 'Apparel',
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true
  },
  {
    id: 'm2',
    name: 'Atzen-Hoodie "Naturtrüb" (Oversized)',
    price: 69.90,
    image: 'hoodie',
    description: '450gsm heavyweight sand-washed organic cotton with original Berlin-Bavaria spray-stencil back print.',
    category: 'Apparel',
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true
  },
  {
    id: 'm3',
    name: 'Bayerischer Steinkrug (0.5L)',
    price: 19.90,
    image: 'mug',
    description: 'Handcrafted grey stoneware beer mug which keeps Atzengold Kellerbier cold much longer than glass. Cobalt fired logo.',
    category: 'Drinkware',
    inStock: true
  },
  {
    id: 'm4',
    name: 'Atzen-Glas Goldrand Edition',
    price: 12.90,
    image: 'glass',
    description: 'Thin-walled elegant crystal lager glass with real fluid gold rim styling. Elevates yeast citrus aromas.',
    category: 'Drinkware',
    inStock: true
  }
];

const renderMerchIcon = (imageName: string, className?: string) => {
  const cn = className || "h-16 w-16 text-amber-500 fill-amber-500/10 stroke-[1.5] transition-transform duration-300 group-hover:scale-110";
  if (imageName === 'cap') {
    return <Tag className={cn} />;
  }
  if (imageName === 'shirt' || imageName === 'hoodie') {
    return <Shirt className={cn} />;
  }
  if (imageName === 'mug' || imageName === 'glass') {
    return <GlassWater className={cn} />;
  }
  return <ShoppingBag className={cn} />;
};

interface MerchShopProps {
  lang: Language;
  onAddCartFeedback: (message: string) => void;
}

export default function MerchShop({ lang, onAddCartFeedback }: MerchShopProps) {
  const t = translations[lang];

  // Cart Management States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'm2': 'L' // Default selected size for the hoodie
  });

  // Checkout modal states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Cart math
  const cartSubtotal = cart.reduce((acc, curr) => {
    const itemPrice = curr.item.promoPrice || curr.item.price;
    return acc + (itemPrice * curr.quantity);
  }, 0);

  const shippingCost = cartSubtotal > 50 ? 0 : 4.90;
  const cartTotal = cartSubtotal + shippingCost;

  const handleSizeChange = (itemId: string, size: string) => {
    setSelectedSizes(prev => ({
      ...prev,
      [itemId]: size
    }));
  };

  const addToCart = (item: MerchItem) => {
    const size = item.sizes ? selectedSizes[item.id] || 'M' : undefined;
    
    setCart(prev => {
      const existingIndex = prev.findIndex(cartItem => 
        cartItem.item.id === item.id && cartItem.selectedSize === size
      );

      if (existingIndex > -1) {
        return prev.map((cartItem, idx) => 
          idx === existingIndex 
            ? { ...cartItem, quantity: cartItem.quantity + 1 } 
            : cartItem
        );
      } else {
        return [...prev, { item, quantity: 1, selectedSize: size }];
      }
    });

    const isEn = lang === 'en';
    const alertMsg = isEn 
      ? `Added 1x "${item.name}"${size ? ` (Size ${size})` : ''} to your Atzen-Cart!`
      : `"${item.name}"${size ? ` (Größe ${size})` : ''} wurde in deinen Atzen-Warenkorb gelegt!`;
    
    onAddCartFeedback(alertMsg);
  };

  const removeFromCart = (itemId: string, size?: string) => {
    setCart(prev => prev.filter(cartItem => 
      !(cartItem.item.id === itemId && cartItem.selectedSize === size)
    ));
  };

  const updateQuantity = (itemId: string, amount: number, size?: string) => {
    setCart(prev => prev.map(cartItem => {
      if (cartItem.item.id === itemId && cartItem.selectedSize === size) {
        const nextQ = cartItem.quantity + amount;
        return {
          ...cartItem,
          quantity: nextQ < 1 ? 1 : nextQ
        };
      }
      return cartItem;
    }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingAddress || !shippingCity || !shippingZip) return;
    setIsSuccess(true);
    setCart([]);
  };

  const closeAndReset = () => {
    setIsSuccess(false);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setShippingName('');
    setShippingAddress('');
    setShippingCity('');
    setShippingZip('');
  };

  return (
    <section id="merch-shop" className="relative bg-canvas py-24 px-4 md:px-8 border-t border-ink/10 texture-print">
      
      {/* Decorative backdrop accent */}
      <div className="absolute top-1/2 right-1/4 h-80 w-80 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        
        {/* Header Display */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 ribbon bg-accent px-5 py-2 text-xs font-mono font-bold text-ink uppercase tracking-widest mb-6">
              <ShoppingBag className="h-4 w-4" />
              Community Merchandise
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tight text-ink font-display md:text-6xl">
              {t.shopTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm md:text-base text-ink font-sans font-bold">
              {t.shopSubtitle}
            </p>
          </div>

          {/* Quick Cart Trigger float badge button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="cursor-pointer self-start md:self-auto rounded-full bg-ink hover:bg-zinc-800 text-canvas px-6 py-4 text-sm flex items-center gap-2 transition-all hover:-translate-y-1 hover:shadow-lg shadow-md"
          >
            <ShoppingCart className="h-5 w-5" />
            {t.shopCartTitle} ({cart.reduce((a, c) => a + c.quantity, 0)})
          </button>
        </div>

        {/* Informational startup logistic banner popup info */}
        <div className="relative mb-12 p-5 rounded-2xl bg-accent/50 text-sm font-bold font-sans text-ink flex items-start gap-3 max-w-3xl shadow-sm border border-accent">
          <Info className="h-6 w-6 text-ink shrink-0 mt-0.5" />
          <p>
            {lang === 'en' 
              ? 'Atzengold logistics update: Heavy glass crates of actual beer are distributed locally via our physical partner network. Merch items and glassware ship carbon-neutrally via standard DHL to any household across Germany!'
              : 'Atzengold Logistik-Hinweis: Schwere Glasflaschen-Kisten vertreiben wir klimaschonend vor Ort über unser lokales Späti- und Kneipen-Netzwerk. Unseren limitierten Streetwear-Merch & Gläser schicken wir dir per DHL direkt bis an deine Haustür!'}
          </p>
        </div>

        {/* Shop Listing Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MERCH_CATALOGUE.map((item) => {
            const sizeMapKey = item.id;
            const currentSize = selectedSizes[sizeMapKey] || 'M';
            const priceToDisplay = item.promoPrice || item.price;

            return (
              <div 
                key={item.id} 
                className="relative rounded-2xl bg-canvas p-5 transition-all duration-300 flex flex-col justify-between shadow-md hover:-translate-y-2 hover:shadow-xl border border-ink/5 group"
              >
                {/* Sale Promo Badge option */}
                {item.promoPrice && (
                  <span className="absolute -top-2 -left-2 ribbon bg-accent text-ink text-xs font-black uppercase font-display px-4 py-1.5 z-10 shadow-sm rotate-[-3deg]">
                    SALE ATZE
                  </span>
                )}

                {/* Styled illustration frame placeholder */}
                <div className="relative h-44 rounded-xl bg-ink/5 flex items-center justify-center select-none mb-4 overflow-hidden group-hover:bg-ink/10 transition-colors">
                  {renderMerchIcon(item.image, "h-20 w-20 text-ink fill-ink/5 stroke-[1.5] transition-all duration-300 group-hover:scale-110 group-hover:fill-accent/40 relative z-10")}
                </div>

                {/* Listing metadata info */}
                <div className="space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-ink/70">{item.category}</span>
                    <h3 className="text-xl font-black text-ink uppercase leading-snug font-display mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold font-sans text-ink/80 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and size selector options */}
                  <div className="mt-4 pt-4 border-t border-ink/10 space-y-4">
                    
                    {/* Sizes Selection if apparel */}
                    {item.sizes && (
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-mono font-bold text-ink uppercase">{t.shopSize}:</span>
                        <div className="flex gap-2 z-10">
                          {item.sizes.map((s) => (
                            <button
                              key={s}
                              onClick={() => handleSizeChange(item.id, s)}
                              className={`cursor-pointer rounded-lg text-sm font-display font-black w-8 h-8 transition-all flex items-center justify-center ${
                                currentSize === s 
                                  ? 'bg-accent text-ink shadow-sm ring-2 ring-accent ring-offset-2 ring-offset-canvas' 
                                  : 'bg-canvas text-ink hover:bg-ink/5 border border-ink/20'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Price Tag values */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-ink font-display" style={{ fontFeatureSettings: '"tnum"' }}>
                        €{priceToDisplay.toFixed(2)}
                      </span>
                      {item.promoPrice && (
                        <span className="text-sm font-black line-through text-ink/50 font-display" style={{ fontFeatureSettings: '"tnum"' }}>
                          €{item.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Add to basket button */}
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full rounded-xl cursor-pointer bg-ink hover:bg-zinc-800 text-canvas font-display font-bold uppercase py-3 px-4 transition-all hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {t.shopAddToCart}
                    </button>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* CART DRAWER BACKDROP MASK (Slide over mockup layout) */}
        {isCartOpen && (
          <div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-md transition-all duration-300 flex justify-end">
            
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-default" onClick={() => setIsCartOpen(false)} />

            {/* Slide-over panel sheet */}
            <div className="relative w-full max-w-md bg-canvas h-full flex flex-col justify-between p-6 shadow-2xl z-50 animate-slideLeft">
              
              {/* Drawer Top Header section */}
              <div className="flex justify-between items-center border-b border-ink/10 pb-4">
                <h3 className="text-2xl font-display font-black uppercase text-ink flex items-center gap-2">
                  <ShoppingCart className="h-6 w-6 text-ink" />
                  {t.shopCartTitle}
                </h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-ink/5 text-ink transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Cart List section */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4 custom-scrollbar pr-2">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-ink/50">
                    <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-ink/30" />
                    <p className="text-lg font-display font-bold uppercase">{t.shopCartEmpty}</p>
                  </div>
                ) : (
                  cart.map((cartItem) => {
                    const priceUnit = cartItem.item.promoPrice || cartItem.item.price;
                    const priceTotalNum = priceUnit * cartItem.quantity;

                    return (
                      <div 
                        key={`${cartItem.item.id}-${cartItem.selectedSize}`} 
                        className="flex items-center gap-4 rounded-xl bg-canvas p-3 border border-ink/10 shadow-sm"
                      >
                        {/* Img circle box */}
                        <div className="h-16 w-16 rounded-lg bg-ink/5 flex items-center justify-center shrink-0">
                          {renderMerchIcon(cartItem.item.image, "h-8 w-8 text-ink fill-ink/10 stroke-[1.5]")}
                        </div>

                        {/* Text detail metadata */}
                        <div className="flex-grow select-none">
                          <h4 className="text-sm font-display font-black text-ink uppercase tracking-tight">{cartItem.item.name}</h4>
                          {cartItem.selectedSize && (
                            <span className="inline-block mt-1 text-[10px] bg-ink/5 text-ink font-bold px-2 py-0.5 rounded-full">
                              Größe {cartItem.selectedSize}
                            </span>
                          )}
                          <p className="text-xs font-bold text-ink/70 mt-1 font-mono text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>€{priceUnit.toFixed(2)}</p>
                        </div>

                        {/* Quantities adjuster inputs */}
                        <div className="flex items-center gap-2 rounded-lg bg-ink/5 p-1">
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, -1, cartItem.selectedSize)}
                            className="cursor-pointer h-7 w-7 rounded-md bg-canvas shadow-sm text-sm font-bold font-mono text-ink hover:bg-ink hover:text-canvas transition-colors"
                          >
                            -
                          </button>
                          <span className="text-sm font-black font-mono text-ink px-1 text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>{cartItem.quantity}</span>
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, 1, cartItem.selectedSize)}
                            className="cursor-pointer h-7 w-7 rounded-md bg-canvas shadow-sm text-sm font-bold font-mono text-ink hover:bg-ink hover:text-canvas transition-colors"
                          >
                            +
                          </button>
                        </div>

                        {/* Total price for product stack to display and trash trigger */}
                        <div className="text-right shrink-0 flex flex-col items-end gap-2 select-none ml-2">
                          <span className="text-sm font-black font-mono text-ink text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>
                            €{priceTotalNum.toFixed(2)}
                          </span>
                          <button
                            onClick={() => removeFromCart(cartItem.item.id, cartItem.selectedSize)}
                            className="text-ink/40 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Checkout Math and Submit Actions */}
              {cart.length > 0 && (
                <div className="border-t border-ink/10 pt-4 space-y-4">
                  <div className="space-y-2 text-sm font-mono font-bold text-ink/80">
                    <div className="flex justify-between">
                      <span className="select-none">Zwischensumme:</span>
                      <span className="text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>€{cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="select-none flex items-center gap-2">
                        <Truck className="h-4 w-4" />
                        Versand:
                      </span>
                      <span className="text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>
                        {shippingCost === 0 ? <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs border border-emerald-200">Gratis (Ab 50€ !)</span> : `€${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="border-t border-ink/10 my-3 pt-3 flex justify-between text-lg font-black text-ink font-display">
                      <span className="uppercase tracking-wide">Gesamtwert:</span>
                      <span className="text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>€{cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    id="btn-trigger-checkout"
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full cursor-pointer rounded-xl bg-accent text-ink font-display font-black uppercase py-4 text-lg flex items-center justify-center gap-2 hover:bg-accent/80 transition-all shadow-md hover:shadow-lg"
                  >
                    <Lock className="h-5 w-5" />
                    {t.shopCartCheckout}
                  </button>
                  <p className="text-center text-[10px] font-mono font-bold text-ink/60 uppercase tracking-wider select-none flex items-center justify-center gap-1.5">
                    <ShieldCheck className="h-3 w-3" />
                    SSL, AES-256 Bit Encrypted Secure Checkout
                  </p>
                </div>
              )}

            </div>
          </div>
        )}

        {/* CHECKOUT MODAL WINDOW (Simulated e-commerce checkout step) */}
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-md animate-fadeIn">
            
            <div className="relative w-full max-w-md bg-canvas rounded-3xl p-6 md:p-8 shadow-2xl">
              
              <button
                onClick={closeAndReset}
                className="absolute top-4 right-4 text-ink/50 hover:bg-ink/5 hover:text-ink rounded-full transition-colors p-2"
              >
                <X className="h-5 w-5" />
              </button>

              {isSuccess ? (
                <div className="text-center py-8 space-y-6 animate-fadeIn">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center bg-accent text-ink rounded-full shadow-lg">
                    <Check className="h-10 w-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-ink uppercase font-display">Vielen Dank, Atze!</h3>
                    <p className="text-sm font-bold font-sans text-ink/80 leading-relaxed">
                      {t.shopCheckoutSuccess}
                    </p>
                  </div>

                  <div className="bg-canvas rounded-2xl p-5 border border-ink/10 text-left text-xs font-mono font-bold text-ink/80 space-y-2 shadow-sm">
                    <p className="font-black text-ink border-b border-ink/10 pb-2 mb-2 uppercase tracking-wide">DHL EXPRESS DELIVERY PREVIEW</p>
                    <p>● Name: <span className="font-sans font-bold text-ink">{shippingName}</span></p>
                    <p>● City: <span className="font-sans font-bold text-ink">{shippingCity} ({shippingZip})</span></p>
                    <p>● Address: <span className="font-sans font-bold text-ink">{shippingAddress}</span></p>
                    <p>● Shipping Method: <span className="font-sans font-bold text-ink">DHL GoGreen</span></p>
                    <p>● Est. Arrival: <span className="bg-accent/20 px-2 py-0.5 rounded text-ink">
                      {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(lang === 'en' ? 'en-US' : 'de-DE', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </span></p>
                  </div>

                  <button
                    onClick={closeAndReset}
                    className="cursor-pointer bg-ink text-canvas rounded-xl py-3 px-6 font-display font-black text-sm uppercase tracking-wider hover:bg-zinc-800 transition-colors w-full shadow-md"
                  >
                    Zurück zum Shop
                  </button>
                </div>
              ) : (
                <form id="form-checkout" onSubmit={handleCheckoutSubmit} className="space-y-6">
                  <div className="border-b border-ink/10 pb-4">
                    <h3 className="text-2xl font-display font-black uppercase text-ink flex items-center gap-3 tracking-tight">
                      <Lock className="h-6 w-6 text-ink/70" />
                      {lang === 'en' ? 'Secure Checkout' : 'Sichere Kasse'}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* Clear Courier & Shipping Fee information header banner */}
                    <div className="bg-accent/30 rounded-xl p-4 text-xs font-bold text-ink/80 space-y-2 border border-accent">
                      <p className="font-black text-ink flex items-center gap-2 font-display text-sm uppercase tracking-wide">
                        <Truck className="h-4 w-4" />
                        {lang === 'en' ? 'Shipping Information' : 'Versand-Informationen'}
                      </p>
                      <p className="font-sans leading-relaxed">
                        {lang === 'en'
                          ? '✓ DHL Premium delivery (GoGreen Climate Neutral). Flat-rate €4.90, free on orders above €50.00. Ships in 2-4 business days.'
                          : '✓ DHL GoGreen (Klimaneutraler Premium-Versand). Pauschal 4,90 €, komplett kostenlos ab 50,00 € Bestellwert. Lieferzeit ca. 2-4 Werktage.'}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-display font-black text-ink/70 uppercase pl-1">Lieferung an (Name):</label>
                      <input
                        type="text"
                        required
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        placeholder="Atze Schulz"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-bold font-sans text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-display font-black text-ink/70 uppercase pl-1">Straße & Hausnummer:</label>
                      <input
                        type="text"
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="Oranienstraße 12"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-bold font-sans text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2 space-y-1.5">
                        <label className="text-xs font-display font-black text-ink/70 uppercase pl-1">Stadt:</label>
                        <input
                          type="text"
                          required
                          value={shippingCity}
                          onChange={(e) => setShippingCity(e.target.value)}
                          placeholder="Berlin"
                          className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-bold font-sans text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-display font-black text-ink/70 uppercase pl-1">PLZ:</label>
                        <input
                          type="text"
                          required
                          value={shippingZip}
                          onChange={(e) => setShippingZip(e.target.value)}
                          placeholder="10999"
                          className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-bold font-sans text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Simulator Watermark alert */}
                  <div className="rounded-xl border border-ink/20 border-dashed p-3 text-[10px] font-bold font-mono text-ink/60 flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      Dies ist ein simulierter Demo-Checkout. Keine realen Geldtransaktionen.
                    </span>
                  </div>

                  <div className="pt-4 border-t border-ink/10 flex justify-between items-center font-display mt-6">
                    <span className="text-lg font-black uppercase text-ink">Zu Bezahlen:</span>
                    <span className="text-3xl font-black text-ink text-body-tabular" style={{ fontFeatureSettings: '"tnum"' }}>€{cartTotal.toFixed(2)}</span>
                  </div>

                  <button
                    id="btn-finalize-purchase"
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-ink text-canvas py-4 text-lg font-display font-black uppercase tracking-wider hover:bg-zinc-800 transition-all text-center shadow-md hover:shadow-xl hover:-translate-y-0.5 mt-4"
                  >
                    Simulierte Zahlung abschließen
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
