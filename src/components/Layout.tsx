import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, Calculator, Image as ImageIcon, User } from 'lucide-react';
import { cn } from '../utils';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/project-details', icon: Calculator, label: 'Estimate' },
    { path: '/design-preferences', icon: ImageIcon, label: 'Projects' },
    { path: '/contact-details', icon: User, label: 'Profile' },
  ];

  return (
    <div className="relative flex h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white shadow-2xl border-x border-slate-200">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <Outlet />
      </div>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 px-4 pb-4 pt-2 flex justify-between safe-area-inset-bottom z-50">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/project-details' && ['/project-details', '/design-preferences', '/package-selection'].includes(location.pathname));
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center gap-1",
                isActive ? "text-[#fb6709]" : "text-slate-400 dark:text-slate-500"
              )}
            >
              <item.icon className={cn("w-6 h-6", isActive && "fill-current")} strokeWidth={isActive ? 2 : 1.5} />
              <p className="text-[10px] font-bold uppercase tracking-wider">{item.label}</p>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
