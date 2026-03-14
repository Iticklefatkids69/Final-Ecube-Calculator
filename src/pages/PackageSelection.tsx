import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PackageSelection() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <ArrowLeft className="w-6 h-6 text-slate-900 dark:text-white" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-slate-900 dark:text-white text-base font-bold leading-tight tracking-tight">2BHK Interior Estimate</h2>
            <p className="text-slate-500 text-xs font-medium">Ecube Interiors</p>
          </div>
        </div>
        <div className="flex w-10 h-10 items-center justify-center overflow-hidden rounded-lg bg-primary/10">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwtii8JAb-5NOquGvYTtyg6A6AkgFAdMxcDaI0HDl6k3F7I0Doa2GZ_JzGp0-Wf3jYcYjJmLpX7d2svp6EJ-32cPayDqJ1vy781wzcXy1rg-T-8MAxvqJ8aCj16yFBZUvBTWZLXmnDm0AjcjMwUlPgz4SQ_K9RnHXr2GbFt2VxmdRcrXX_7T0WE74Izw8E5cCO12m-G__hviYI3rY_-MSQNclPCh5DWDVGOECHww8hoVCFkn2EhJ7cV41RqjQVzIIvsFB9p0PMwU4U" 
            alt="Logo" 
            className="w-8 h-8 object-contain"
          />
        </div>
      </div>

      {/* Hero Title */}
      <section className="px-4 pb-3 pt-6">
        <h1 className="text-slate-900 dark:text-white text-2xl font-black leading-tight tracking-[-0.015em]">Choose Your Package</h1>
        <p className="text-slate-500 text-sm mt-1">Select a tier that matches your style and budget</p>
      </section>

      {/* Pricing Cards */}
      <div className="flex flex-col gap-5 px-4 py-4">
        {/* Economy */}
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold">Economy</h3>
              <span className="text-primary text-[10px] font-bold uppercase tracking-wider rounded-full bg-primary/10 px-3 py-1 border border-primary/20">Value</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white text-3xl font-black leading-tight">₹6,00,000</span>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-wide">Starting from</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/contact-details')}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-bold tracking-wide hover:bg-slate-200 transition-colors"
          >
            Continue to Contact Details
          </button>
          <div className="flex flex-col gap-3">
            {['Basic Wardrobes', 'Laminate Finish', 'Standard Hardware'].map((feature, i) => (
              <div key={i} className="text-sm font-medium flex gap-3 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="text-primary w-5 h-5" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Premium */}
        <div className="flex flex-col gap-5 rounded-xl border-2 border-primary bg-white dark:bg-slate-900 p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-black px-4 py-1 rounded-bl-lg uppercase tracking-widest">Most Popular</div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold">Premium</h3>
              <span className="text-primary text-[10px] font-bold uppercase tracking-wider rounded-full bg-primary/10 px-3 py-1 border border-primary/20">Standard+</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white text-3xl font-black leading-tight">₹12,00,000</span>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-wide">Starting from</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/contact-details')}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20 hover:brightness-110 transition-all"
          >
            Continue to Contact Details
          </button>
          <div className="flex flex-col gap-3">
            {['Premium Wardrobes', 'Acrylic Finish', 'Branded Hardware', 'Modular Kitchen'].map((feature, i) => (
              <div key={i} className="text-sm font-medium flex gap-3 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="text-primary w-5 h-5" />
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Luxury */}
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 className="text-slate-900 dark:text-white text-lg font-bold">Luxury</h3>
              <span className="text-primary text-[10px] font-bold uppercase tracking-wider rounded-full bg-primary/10 px-3 py-1 border border-primary/20">Bespoke</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 dark:text-white text-3xl font-black leading-tight">₹20,00,000</span>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-wide">Starting from</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/contact-details')}
            className="flex w-full cursor-pointer items-center justify-center rounded-lg h-12 bg-slate-900 dark:bg-slate-800 text-white text-sm font-bold tracking-wide hover:bg-black transition-colors"
          >
            Continue to Contact Details
          </button>
          <div className="flex flex-col gap-3">
            {['Bespoke Designs', 'PU Finish', 'High-end Hardware', 'Luxury Lighting'].map((feature, i) => (
              <div key={i} className="text-sm font-medium flex gap-3 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="text-primary w-5 h-5" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
