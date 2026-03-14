import { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils';

export default function DesignPreferences() {
  const navigate = useNavigate();
  const [style, setStyle] = useState('minimalist');
  const [rooms, setRooms] = useState<string[]>(['living-room', 'home-office']);

  const styles = [
    {
      id: 'modern',
      label: 'Modern',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_RMjdrcFsMPH6Lb6-1Zpne1kpIxL5A3ZFUsnDwhwmRBfo9XNbahMTNLg3jL1nxhkGfX8vayHkLNAI23m0jcQxrJNL4pImHUrjmsZEs7UzSmel3aTmjsBwMgtDkiOlJ3jU_Ek_IPsZ8XWlXHwYjnhJhWrh9iZR7x1gnJ98afrcLOvxRRD5U-I-8tu8lMVxLYKdaUhl8eqsTV4DEU_LKcRm014yTWg6CvWmXPyj8mE70uBcQgNn5PODarbMvFmOT5UnM0vo1mEO3Bmm'
    },
    {
      id: 'traditional',
      label: 'Traditional',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5EZy8fy3Bl7UJk5vDjHa4tJThcactNLB-kPqO5MxwIqeubYJAi-fRM3l0QjWz1IrjblUynmeTIwytHz3g6ZqPQgDUNIAwo0sBGaTFhbVmFjbXYg0BTK1yRsi-OID1glF5Sx7D4C6sOWdUwfEU609QKIj-OSWvBfdvP-Kn5oywwaqtEpixV28YDoWQL-athUYXMVHHYtakwSuDocBJvtKS_xbd2XCKwfXhEj9E9P_Bkl197ch-baoQt_2G3R0kDHxwH91D4u4WJNK3'
    },
    {
      id: 'minimalist',
      label: 'Minimalist',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlTOzie87fT5ZyZIfiRn8kxgj6Bg5BvancE5H3lGr9LJzFSRj88JPMERN-Y9xp7cGUkLz3_LeLCpFE1wwL_x_q4au09MTAkZZz1r5lry4yjyuG7Mliz-4f46SZRPO26eHt7Rhglm6tURepTgMHx_UJC4YR_npnZ1KOZQBrH3ZwHGIdkbPIE3axdBULlNUHwbulua8Anzw3pcPrer6nRVf_IyXR5p0HtnCuAPF76Kw53kiAiZM5eXsIbVDQX2XAEmgi88T6dvomolq4'
    },
    {
      id: 'luxury',
      label: 'Luxury',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHl7VUxMzOXIVWrJcR9lQn6ldDka4K0LJnpZtgWZwJvu0BS-MEWYMwSbhTvORbY1H6nBeEeUp6aVMYjik_25_64lt2NwnEBIZLZcQ3SP5ZQi-VibaqMfKf_f_oT7v5Psy4VF2b1APWGxzQnypKuVzp54PorTRFMTXWfb-15QYPXq92qqOR2T8gATrBUYJUfiC307DkJAUIrkwOnzHwYRPIeO-hRZj4KW68yFjucBx4k3UYIeuaGXLBF4ASwC42LivN0CH3yFa6jF32'
    }
  ];

  const roomOptions = [
    { id: 'living-room', label: 'Living Room' },
    { id: 'master-bedroom', label: 'Master Bedroom' },
    { id: 'kitchen', label: 'Kitchen' },
    { id: 'dining-room', label: 'Dining Room' },
    { id: 'home-office', label: 'Home Office' },
    { id: 'bathroom', label: 'Bathroom' },
    { id: 'nursery', label: 'Nursery' },
  ];

  const toggleRoom = (id: string) => {
    setRooms(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col min-h-full pb-40">
      {/* Header */}
      <div className="flex items-center bg-white dark:bg-slate-900 p-4 pb-2 justify-between sticky top-0 z-10 border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="text-slate-900 dark:text-slate-100 flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Design Preferences
        </h2>
        <div className="size-10"></div>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-3 p-6 bg-white dark:bg-slate-900">
        <div className="flex gap-6 justify-between items-center">
          <p className="text-slate-900 dark:text-slate-100 text-sm font-semibold leading-normal uppercase tracking-wider">Step 4 of 6</p>
          <p className="text-primary text-sm font-bold leading-normal">75% Complete</p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2 w-full overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '75%' }}></div>
        </div>
      </div>

      {/* Style Selection */}
      <div className="p-6">
        <h3 className="text-slate-900 dark:text-slate-100 tracking-tight text-xl font-bold leading-tight mb-2">Choose your style</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal mb-6">Select the aesthetics that resonate with you</p>
        
        <div className="grid grid-cols-2 gap-4">
          {styles.map((s) => {
            const isSelected = style === s.id;
            return (
              <div 
                key={s.id}
                onClick={() => setStyle(s.id)}
                className={cn(
                  "relative group cursor-pointer rounded-xl overflow-hidden transition-all",
                  isSelected ? "border-2 border-primary ring-2 ring-primary/20" : "border-2 border-transparent hover:border-primary/50"
                )}
              >
                <div 
                  className={cn(
                    "bg-cover bg-center flex flex-col gap-3 justify-end p-4 aspect-square",
                    isSelected ? "rounded-lg" : "rounded-xl"
                  )}
                  style={{ backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 60%), url("${s.img}")` }}
                >
                  <p className="text-white text-sm font-bold leading-tight">{s.label}</p>
                </div>
                <div className={cn(
                  "absolute top-2 right-2 bg-primary text-white rounded-full p-1 shadow-md transition-opacity",
                  isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                )}>
                  <Check className="w-4 h-4" strokeWidth={3} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Room Selection */}
      <div className="p-6 pt-2">
        <h3 className="text-slate-900 dark:text-slate-100 tracking-tight text-xl font-bold leading-tight mb-2">Select rooms</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal mb-6">Which rooms are we designing today?</p>
        
        <div className="flex flex-wrap gap-3">
          {roomOptions.map((room) => {
            const isSelected = rooms.includes(room.id);
            return (
              <button
                key={room.id}
                onClick={() => toggleRoom(room.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full font-medium text-sm flex items-center gap-2 transition-colors border",
                  isSelected 
                    ? "bg-primary text-white border-primary" 
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary"
                )}
              >
                {isSelected && <CheckCircle2 className="w-5 h-5" />}
                {room.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fixed Footer Actions */}
      <div className="fixed bottom-[72px] left-0 right-0 max-w-md mx-auto bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 p-4 flex gap-4 z-40">
        <button 
          onClick={() => navigate(-1)}
          className="flex-1 py-4 px-6 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          Back
        </button>
        <button 
          onClick={() => navigate('/package-selection')}
          className="flex-[2] py-4 px-6 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
