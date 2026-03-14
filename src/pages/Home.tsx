import { Menu, UserCircle, ArrowRight, Award, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full pb-24">
      {/* Top Navigation */}
      <div className="flex items-center bg-white dark:bg-slate-900 p-4 justify-between sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
        <button className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center">
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">
          Ecube Interiors
        </h2>
        <div className="flex w-10 items-center justify-end">
          <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-transparent text-slate-900 dark:text-white">
            <UserCircle className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative h-[45vh] w-full overflow-hidden shrink-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBqfhyLUVSRRMnIWeCc6FMWaZGA4zI6GHGua8RBMIVOBTNFJGSsCBL7LQaoTMlcDe3PYbITgP3odFPKP2-Nr_PraSlaJYJX7j-6DBKfaYaV3th7aBfxZP_sHPlXoDuppIvpmnKoC2bBFVsPIa5nKFofuOSp6kBWLpNeAAFV3mhVS2iZpnFdldTBMOK5KAjk1e0pvOvwU-B7EC_RHrfK2zpYlsZ_i4qc87h_7Ky1LRpQDV0qd89jXaZ9cjErY-Y0thcR3bVbKKudXrlA")'
          }}
        />
        <div className="absolute bottom-6 left-6">
          <span className="inline-block bg-primary px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-2">
            Premium Design
          </span>
          <p className="text-white text-3xl font-bold leading-tight drop-shadow-md">
            Crafting Your Dream Spaces
          </p>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="px-6 py-8">
        <h1 className="text-slate-900 dark:text-white text-[28px] font-extrabold leading-tight text-center mb-4">
          Estimate Your Home Interior Cost in <span className="text-primary">2 Minutes</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-center text-base mb-8">
          Get an accurate, personalized quote for your dream home without any hidden charges.
        </p>
        
        <button 
          onClick={() => navigate('/project-details')}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 text-lg transition-all active:scale-[0.98]"
        >
          Start Estimation
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Trust Indicators */}
      <div className="flex flex-wrap gap-4 px-6 pb-12">
        <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <Award className="text-primary w-8 h-8 mb-1" />
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Experience</p>
          <p className="text-slate-900 dark:text-white text-xl font-bold">15+ Years</p>
        </div>
        <div className="flex min-w-[140px] flex-1 flex-col gap-2 rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <ShieldCheck className="text-primary w-8 h-8 mb-1" />
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Warranty</p>
          <p className="text-slate-900 dark:text-white text-xl font-bold">10 Years</p>
        </div>
      </div>
    </div>
  );
}
