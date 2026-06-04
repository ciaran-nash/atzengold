import React, { useState } from 'react';
import { 
  Briefcase, 
  Mail, 
  Phone, 
  ShoppingBag, 
  Calculator, 
  Check, 
  TrendingUp, 
  FileCheck2,
  AlertCircle
} from 'lucide-react';
import { translations } from '../constants/translations';
import { Language } from '../types';

interface B2BPortalProps {
  lang: Language;
}

export default function B2BPortal({ lang }: B2BPortalProps) {
  const t = translations[lang];

  // Form states
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  // Quantities for wholesale calculator
  const [crates, setCrates] = useState<number>(5);
  const [kegs, setKegs] = useState<number>(2);

  // Success state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Calculations
  const PRICE_CRATE = 18.90; // Premium wholesale pricing
  const PRICE_KEG = 79.00;   // 30L draft keg

  const totalCratesCost = crates * PRICE_CRATE;
  const totalKegsCost = kegs * PRICE_KEG;
  const grandTotal = totalCratesCost + totalKegsCost;

  // Additional technical wholesale specs (Liters, weight)
  const totalLiters = (crates * 10) + (kegs * 30); // 20 bottles of 0.5L = 10L per crate
  const totalWeightKg = (crates * 18.2) + (kegs * 39.5); // Crate is ~18kg full, Keg is ~40kg full

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check fields
    if (!name || !businessName || !email) {
      setErrorText(lang === 'en' ? 'Please fill out at least Name, Business and Email, Atze!' : 'Bitte fülle mindestens Name, Laden/Kneipe und E-Mail aus, Atze!');
      return;
    }

    setErrorText('');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setBusinessName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setCrates(5);
    setKegs(2);
    setIsSubmitted(false);
  };

  return (
    <section id="b2b-gastronomy" className="relative bg-primary-deep light:bg-canvas py-24 px-4 md:px-8 border-t border-ink/10 overflow-hidden z-10 texture-print">
      
      {/* Background motif */}
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.03] pointer-events-none mix-blend-overlay flex items-center justify-center">
         <span className="font-display text-[30vw] tracking-tighter rotate-12 select-none">B2B</span>
      </div>

      <div className="relative mx-auto max-w-7xl z-10">
        
        {/* Header Block */}
        <div className="mb-12 border-b border-ink/10 pb-8">
          <div className="inline-flex items-center gap-2 ribbon bg-accent px-5 py-2 text-xs font-mono font-bold text-ink uppercase tracking-widest mb-6">
            <Briefcase className="h-4 w-4" />
            B2B Wholesale Portal
          </div>
          <h2 className="text-display-lg text-canvas light:text-ink max-w-3xl">
            {t.b2bTitle}
          </h2>
          <p className="mt-6 text-body-lg text-canvas/80 light:text-ink/80 max-w-2xl font-mono">
            {t.b2bSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          
          {/* Info and Wholesale Metrics Panel (Left Side, 5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Visual Specs / Brand Pitching */}
            <div className="bg-canvas rounded-2xl p-6 md:p-8 shadow-xl border border-ink/10 space-y-6">
              <h3 className="text-heading-md border-b border-ink/10 pb-3 flex items-center gap-2 uppercase">
                <TrendingUp className="h-5 w-5 text-accent" />
                Why partners love Atzengold
              </h3>

              <div className="grid grid-cols-1 gap-6 text-sm font-mono">
                <div className="relative pl-6 stripe-accent before:absolute before:left-0 before:top-0 before:bottom-0 before:w-2 before:bg-accent group">
                  <h4 className="font-bold uppercase tracking-wider text-ink mb-1 flex items-center gap-2">
                    <span className="text-accent">01.</span> High Brand Loyalty
                  </h4>
                  <p className="text-xs text-ink-mute leading-relaxed">The unique blend of Franconian cellar yeast purity and Berlin street design attracts younger, cult-following crowds.</p>
                </div>

                <div className="relative pl-6 stripe-accent before:absolute before:left-0 before:top-0 before:bottom-0 before:w-2 before:bg-accent group">
                  <h4 className="font-bold uppercase tracking-wider text-ink mb-1 flex items-center gap-2">
                    <span className="text-accent">02.</span> Total Cooperation Integrity
                  </h4>
                  <p className="text-xs text-ink-mute leading-relaxed">We brew exclusively in top-rated Franconian facilities ensuring world-class stability and perfect carbonation depth.</p>
                </div>

                <div className="relative pl-6 stripe-accent before:absolute before:left-0 before:top-0 before:bottom-0 before:w-2 before:bg-accent group">
                  <h4 className="font-bold uppercase tracking-wider text-ink mb-1 flex items-center gap-2">
                    <span className="text-accent">03.</span> Live Tracker Ingress
                  </h4>
                  <p className="text-xs text-ink-mute leading-relaxed">Wholesale accounts listed directly on our 3D Finder receive free local GPS organic traffic routing and stock alert updates.</p>
                </div>
              </div>
            </div>

            {/* Wholesale Pricing Metric Calculator Display */}
            <div className="bg-canvas rounded-2xl p-6 md:p-8 shadow-xl border border-ink/10 space-y-6">
              <h3 className="text-heading-sm border-b border-ink/10 pb-3 flex items-center gap-2 uppercase">
                <Calculator className="h-5 w-5 text-accent" />
                {t.b2bFormCalculator}
              </h3>
              
              <div className="space-y-6">
                {/* Crates Range Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-mono font-bold border-b border-ink/10 border-dashed pb-1">
                    <span className="uppercase text-ink">{t.b2bFormCrates}</span>
                    <span className="text-ink bg-accent/20 px-2 rounded text-body-tabular">{crates}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={crates}
                    onChange={(e) => setCrates(parseInt(e.target.value) || 0)}
                    className="w-full h-2 rounded-full bg-ink/10 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent accent-accent"
                  />
                  <span className="text-xs font-mono text-ink-mute block text-right">{t.b2bPriceCrate}</span>
                </div>

                {/* Kegs Range Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-mono font-bold border-b border-ink/10 border-dashed pb-1">
                    <span className="uppercase text-ink">{t.b2bFormKegs}</span>
                    <span className="text-ink bg-accent/20 px-2 rounded text-body-tabular">{kegs}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={kegs}
                    onChange={(e) => setKegs(parseInt(e.target.value) || 0)}
                    className="w-full h-2 rounded-full bg-ink/10 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent accent-accent"
                  />
                  <span className="text-xs font-mono text-ink-mute block text-right">{t.b2bPriceKeg}</span>
                </div>

                {/* Calculated summary metrics */}
                <div className="border-t border-ink/10 pt-4 grid grid-cols-2 gap-4 text-sm font-mono">
                  <div className="rounded-xl border border-ink/10 p-3 text-center bg-canvas/50">
                    <span className="text-ink-mute select-none uppercase block text-xs">Total Vol:</span>
                    <span className="block font-bold mt-1 text-ink text-body-tabular">{totalLiters} L</span>
                  </div>
                  <div className="rounded-xl border border-ink/10 p-3 text-center bg-canvas/50">
                    <span className="text-ink-mute select-none uppercase block text-xs">Est. Weight:</span>
                    <span className="block font-bold mt-1 text-ink text-body-tabular">~{totalWeightKg.toFixed(0)} kg</span>
                  </div>
                </div>

                {/* Total Value */}
                <div className="rounded-xl mt-2 flex justify-between items-center bg-ink p-5 text-canvas shadow-lg">
                  <span className="text-sm font-bold uppercase tracking-wider">{t.b2bFormTotal}:</span>
                  <span className="text-2xl font-black text-accent font-mono text-body-tabular">
                    €{grandTotal.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact order form column (Right Side, 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-canvas rounded-2xl p-6 md:p-8 shadow-xl border border-ink/10 h-full">
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-6 animate-fadeIn">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center bg-accent text-ink rounded-full shadow-md">
                    <FileCheck2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-display-md text-ink uppercase tracking-tight mt-6">
                    {lang === 'en' ? 'Prost, Atze!' : 'Spitzenklasse, Kumpel!'}
                  </h3>
                  <p className="mx-auto max-w-md text-body-md text-ink/80 font-mono font-medium">
                    {t.b2bFormSuccess}
                  </p>

                  <div className="bg-canvas rounded-xl border border-ink/10 p-6 max-w-md mx-auto text-left text-sm font-mono text-ink/80 space-y-3 shadow-sm relative overflow-hidden">
                    {/* Tape effect removed in favor of cleaner design */}
                    <p className="font-bold text-ink border-b border-ink/10 pb-2 uppercase tracking-wider">Receipt Details:</p>
                    <p className="flex justify-between border-b border-ink/5 border-dashed pb-1"><span>Name:</span> <span className="font-bold text-ink">{name}</span></p>
                    <p className="flex justify-between border-b border-ink/5 border-dashed pb-1"><span>Business:</span> <span className="font-bold text-ink">{businessName}</span></p>
                    <p className="flex justify-between border-b border-ink/5 border-dashed pb-1"><span>Crates:</span> <span className="font-bold text-ink text-body-tabular">{crates} ({crates * 10}L)</span></p>
                    <p className="flex justify-between border-b border-ink/5 border-dashed pb-1"><span>Kegs:</span> <span className="font-bold text-ink text-body-tabular">{kegs} ({kegs * 30}L)</span></p>
                    <p className="flex justify-between pt-2 text-base"><span className="uppercase font-bold text-ink">Est. Total:</span> <span className="font-black text-ink bg-accent/20 px-2 rounded text-body-tabular">€{grandTotal.toFixed(2)}</span></p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-8 cursor-pointer inline-flex items-center gap-2 bg-ink text-canvas rounded-xl px-6 py-3 font-mono font-bold uppercase hover:bg-zinc-800 transition-colors shadow-md hover:shadow-lg"
                  >
                    ← Send another inquiry
                  </button>
                </div>
              ) : (
                <form id="form-b2b" onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-display-md text-ink uppercase border-b border-ink/10 pb-4">
                    {lang === 'en' ? 'Wholesale Inquiry' : 'Direkte B2B-Anfrage'}
                  </h3>

                  {errorText && (
                    <div className="p-4 bg-red-50 rounded-xl border border-red-200 text-sm font-mono font-bold text-red-800 flex items-center gap-3 shadow-sm">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      {errorText}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-mono font-bold text-ink/70 uppercase">{(t.b2bFormName || 'Name')} *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Gabriel"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-mono text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-mono font-bold text-ink/70 uppercase">{(t.b2bFormBusiness || 'Business')} *</label>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Late-Night Späti Gostenhof"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-mono text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-mono font-bold text-ink/70 uppercase">{(t.b2bFormEmail || 'Email')} *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="atze@kneipe.de"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-mono text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-mono font-bold text-ink/70 uppercase">{(t.b2bFormPhone || 'Phone')}</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+49 178 1234567"
                        className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-mono text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-mono font-bold text-ink/70 uppercase">{(t.b2bFormMessage || 'Message')}</label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={lang === 'en' ? "We need delivery next Friday for our beer garden opening" : "Wir benötigen die Kisten am liebsten bis nächsten Donnerstag für die Eröffnung am Wochenende!"}
                      className="w-full rounded-xl border border-ink/20 bg-canvas p-3 text-sm font-mono text-ink placeholder-ink/30 focus:outline-none focus:ring-2 focus:ring-accent transition-shadow"
                    />
                  </div>

                  <button
                    id="btn-b2b-submit"
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-accent text-ink py-4 px-6 text-sm font-mono font-bold uppercase hover:bg-accent/80 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3 mt-4"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    {(t.b2bFormSubmit || 'Submit')}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
