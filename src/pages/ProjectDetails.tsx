import { useState } from 'react';
import { ArrowLeft, ArrowRight, Home, Key, Hammer, BedSingle, Bed, BedDouble, Building, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils';

export default function ProjectDetails() {
  const navigate = useNavigate();
  const [projectType, setProjectType] = useState('move-in');
  const [bhkSize, setBhkSize] = useState('2');

  const projectTypes = [
    {
      id: 'move-in',
      title: 'Move-in',
      desc: 'Ready to occupy homes looking for interior styling.',
      icon: Home,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCD9ASeYgDig4EjJ0x3akk0Ea2BUfpClrsykv3fot9-2_0bb0FjG6ICDamMPXKeOYE0xUcaiA7PH19q-wfUstPffU8lM3rFgU7wRMFNzohmo0NYUKH4FObd-ogksHa0kPQStT-fhR0mmyOPeLBpa8t3gjSvPuNRihiPaC_wM8taD6brPDqAdosHxoCuerHa5C8XOW5y3m_vZoinVhjH3_1sRspc4D8crhdf3R1FN8JXU1DQapFA09HUi8-OxFfX5bg2_976ZgL6421D'
    },
    {
      id: 'rental',
      title: 'Rental',
      desc: 'Manage or furnish your property for high rental yield.',
      icon: Key,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaH3Vi5AyUYWsGCGz18H-_uQdifjobUj_4ijxCnP_MgMZ1c_3l2GyF7z4tdiW9wSPwgmasSNXqPHnQlXcGGcad4HG57Rx9GLHF6txnVljTacDGiG1O6717EZxdW78FR4ei-DgFAx6GflRpQz18uzfLHSFTrdMutxqUmJzvd-7_vdEu4kvspE2qBvSb2WjRWLvJ43BY1seNt6bCaXwBnxTx8vfYC46SGVi0enIazTUzC7a4HD4SyZgkMwaov4iYxCsWpUKVV93or6-u'
    },
    {
      id: 'renovation',
      title: 'Renovation',
      desc: 'Upgrade your existing space with fresh designs.',
      icon: Hammer,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEU4kgPwo51GyvrEJerTt5w7TcpbhDagEixINmBtJJojz44hXPOkYtXr6YzYrOiLHmR0VixVmf8mUFot0Ezz3TGEbolz6D9xAdIR5ZQKdRWSktAFX-ZL5ag8DnZd80nVgfwTyB9gSmg1ErEcj6XDJEFhkMTaossO8fUVUWsHQUT7XRMGMqtga_wGRgIKpMLW30f13nMWEneEFf412h_VbzjEcjFLG9U_mnj0K-TQT4vbxp5jhwx9tYYh6k_RBZxgnss6SGx2eVPMbi'
    }
  ];

  const bhkSizes = [
    { id: '1', label: '1 BHK', icon: BedSingle },
    { id: '2', label: '2 BHK', icon: Bed },
    { id: '3', label: '3 BHK', icon: BedDouble },
    { id: '4', label: '4 BHK', icon: Building },
    { id: '4+', label: '4+ BHK', icon: Building2 },
    { id: 'villa', label: 'Villa', icon: Home },
  ];

  return (
    <div className="flex flex-col min-h-full pb-40">
      {/* Header */}
      <div className="flex items-center bg-white dark:bg-slate-900 p-4 pb-2 justify-between sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 flex size-12 shrink-0 items-center justify-start">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
          Project Details
        </h2>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-3 p-4 bg-white dark:bg-slate-900">
        <div className="flex gap-6 justify-between items-center">
          <p className="text-slate-900 dark:text-slate-100 text-base font-semibold leading-normal">Setup Progress</p>
          <p className="text-primary text-sm font-bold leading-normal">Step 1 of 3</p>
        </div>
        <div className="rounded-full bg-primary/10 dark:bg-primary/5 h-2 overflow-hidden">
          <div className="h-2 rounded-full bg-primary" style={{ width: '33.33%' }}></div>
        </div>
      </div>

      {/* Project Type */}
      <div className="px-4 pt-6 pb-2">
        <h2 className="text-slate-900 dark:text-slate-100 text-[22px] font-bold leading-tight tracking-[-0.015em]">What's your project type?</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Select the category that best fits your needs</p>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {projectTypes.map((type) => {
          const isSelected = projectType === type.id;
          return (
            <div 
              key={type.id}
              onClick={() => setProjectType(type.id)}
              className={cn(
                "flex items-center justify-between gap-4 rounded-xl p-5 shadow-sm border-2 cursor-pointer transition-all",
                isSelected 
                  ? "bg-white dark:bg-slate-800 border-primary" 
                  : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-primary/50"
              )}
            >
              <div className="flex flex-[2_2_0px] flex-col gap-3">
                <div className="flex items-center gap-2">
                  <type.icon className={cn("w-6 h-6", isSelected ? "text-primary" : "text-slate-400")} />
                  <p className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight">{type.title}</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-normal">{type.desc}</p>
                <button className={cn(
                  "flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 text-sm font-semibold transition-colors",
                  isSelected 
                    ? "bg-primary text-white" 
                    : "bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                )}>
                  <span>{isSelected ? 'Selected' : 'Select'}</span>
                </button>
              </div>
              <div className={cn(
                "w-24 h-24 rounded-lg flex items-center justify-center overflow-hidden shrink-0",
                isSelected ? "bg-primary/5" : "bg-slate-100 dark:bg-slate-700"
              )}>
                <div 
                  className="w-full h-full bg-cover bg-center" 
                  style={{ backgroundImage: `url('${type.img}')` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Size Selection */}
      <div className="px-4 pt-6 pb-2">
        <h2 className="text-slate-900 dark:text-slate-100 text-[22px] font-bold leading-tight tracking-[-0.015em]">Select BHK Size</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Number of bedrooms in your property</p>
      </div>

      <div className="flex overflow-x-auto gap-3 px-4 pb-6 no-scrollbar">
        {bhkSizes.map((size) => {
          const isSelected = bhkSize === size.id;
          return (
            <div 
              key={size.id}
              onClick={() => setBhkSize(size.id)}
              className={cn(
                "flex-shrink-0 w-32 aspect-square rounded-xl flex flex-col items-center justify-center gap-2 shadow-sm cursor-pointer transition-all",
                isSelected 
                  ? "bg-white dark:bg-slate-800 border-2 border-primary" 
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary/50"
              )}
            >
              <span className={cn("font-bold text-xl", isSelected ? "text-primary" : "text-slate-900 dark:text-slate-100")}>
                {size.label}
              </span>
              <size.icon className={cn("w-8 h-8", isSelected ? "text-primary" : "text-slate-400")} />
            </div>
          );
        })}
      </div>

      {/* Fixed Next Button */}
      <div className="fixed bottom-[72px] left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 max-w-md mx-auto z-40">
        <button 
          onClick={() => navigate('/design-preferences')}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>Next Step</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
