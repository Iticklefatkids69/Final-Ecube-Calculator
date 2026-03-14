import { ArrowLeft, MapPin, Building, Store, Phone, Mail, Camera, BarChart2, MessageSquare, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ContactDetails() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full pb-40">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 justify-between">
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
      </header>

      {/* Location Section */}
      <section className="mt-8 px-4">
        <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight mb-4">Find Us Across Chennai</h2>
        
        <div className="w-full h-48 rounded-xl bg-slate-200 dark:bg-slate-800 relative mb-4 overflow-hidden border border-slate-200 dark:border-slate-800">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-70" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDHnnIAl3a6feXAyWKopgTyc3WVk5paXU5eQjNLD8UlyvWR4OZ9NGarFQ6nmS5Gq9kysvLnNK2iwm88a0W8dapWQJtnZo0DaC157YkpA3NpzAZxY8quVQBAyVVhpDWhsdx3Q3Qh6mUqgZFz7NB2LTmOVIKPrI9DsRKXIDaBc8GGblJ8QOE59XiV9UrW_u2fcTMytnZjSCTPoC7qCNSCYb1oLhG-B_MffN46aA9B4BZzOW-TmZEgCMcUiSieDjW_-b6_xTrgvJK4-khO')" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-primary p-2 rounded-full shadow-lg">
              <MapPin className="text-white w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex gap-4">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
              <Building className="text-primary w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Corporate Office</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1">5/44, Valluvar Salai, Third Floor, Ramapuram, Chennai – 600089</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex gap-4">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
              <Store className="text-primary w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Experience Center</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1">41, 83t Street, Sarvamangala Colony, Ashok Nagar, Chennai 600083</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Contact Info */}
      <footer className="mt-12 bg-slate-900 text-white p-6 rounded-t-3xl pb-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-white p-2 rounded-lg">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX2LPjhjZYrWXszMetrbn2Td4heQFPnd9nAtp3EKpXBgSeSp0tKf5cmCqDOBAyfYSEucmLF-K28KOrcWpm5xsa19Z4CYH504tRejYEwLbdbpsKZxm2awZRN8Fsj_EQD5nAl3NB92-niLYYpjb1Z8amUqleHaLH9vMCRk70lB6wkbAGsROzO9HiNcl-5GwP_4NFfLJdVfyGXHgFWG3YDAfiFAWcy6LizLevhM08ho_uTbEOAim07leqAInQIlNxadpZr6tdIOMUYzbI" 
              alt="Footer Logo" 
              className="w-8 h-8 object-contain"
            />
          </div>
          <h3 className="text-xl font-black tracking-tighter">ECUBE <span className="text-primary italic">INTERIORS</span></h3>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4">
            <Phone className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-xs uppercase font-bold tracking-widest text-slate-500">Contact</span>
              <p className="text-sm font-medium">044 4511 0303</p>
              <p className="text-sm font-medium">+91 9962483981</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Mail className="text-primary w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-xs uppercase font-bold tracking-widest text-slate-500">Email</span>
              <p className="text-sm font-medium">info@ecubeinteriors.in</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8 pt-8 border-t border-slate-800">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary">
            <Camera className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary">
            <BarChart2 className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-primary">
            <MessageSquare className="w-5 h-5" />
          </a>
        </div>
        
        <p className="mt-8 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold text-center">
          © 2024 Ecube Interiors. All Rights Reserved.
        </p>
      </footer>

      {/* Book Consultation Button */}
      <div className="fixed bottom-[72px] left-0 right-0 px-4 z-40 max-w-md mx-auto">
        <button className="flex w-full items-center justify-center rounded-xl h-14 bg-primary text-white text-base font-bold tracking-wide shadow-2xl shadow-primary/40 hover:brightness-110 transition-all active:scale-[0.98]">
          <Calendar className="mr-2 w-5 h-5" />
          Book Free Consultation
        </button>
      </div>
    </div>
  );
}
