'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, ShieldCheck, Clock, BarChart3, User, Settings, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter(); // Add useRouter
  const displayUsername = user?.username || 'ItsMyArt_Saka';

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    router.push('/login');
  };

  const navItems = [
    { icon: Home, label: 'Home', href: '/dashboard', isActive: pathname === '/dashboard' },
    { icon: ShieldCheck, label: 'Verification', href: '/verify', isActive: pathname === '/verify' },
    { icon: Clock, label: 'Timeline', href: '/dashboard/timeline', isActive: pathname === '/dashboard/timeline' },
    { icon: BarChart3, label: 'Forensic Breakdown', href: '/dashboard/forensics', isActive: pathname === '/dashboard/forensics' },
    { icon: User, label: 'Profile', href: `/profile/${displayUsername}`, isActive: pathname?.startsWith('/profile') },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings', isActive: pathname === '/dashboard/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-56 bg-white border-r border-slate-200 flex flex-col z-40">
      {/* ... logo ... */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  item.isActive
                    ? 'bg-violet-100 text-violet-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-400 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-medium text-slate-700 truncate">{displayUsername}</span>
        </div>
        <button
          onClick={handleLogout}
          className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}
