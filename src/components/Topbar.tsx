import React from 'react';
import { Search, Menu, Settings } from 'lucide-react';
import { NotificationDropdown } from './NotificationDropdown';
import usersData from '@/data/users.json';
import { useLocation } from 'wouter';

interface TopbarProps {
  setIsMobileOpen: (v: boolean) => void;
}

export function Topbar({ setIsMobileOpen }: TopbarProps) {
  const [location] = useLocation();
  const user = usersData[0];

  // Initials for avatar
  const initials = user.name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 px-4 md:px-6 bg-white border-b border-border flex items-center justify-between sticky top-0 z-30">
      {/* Left: hamburger (mobile) + search */}
      <div className="flex items-center gap-3 flex-1">
        <button
          className="md:hidden p-2 -ml-2 text-muted-foreground hover:bg-secondary rounded-md"
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search"
            aria-label="Search"
            className="w-full h-9 pl-9 pr-4 bg-gray-100 border-0 rounded-full text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Right: notification, settings, avatar, name */}
      <div className="flex items-center gap-2 sm:gap-3">
        <NotificationDropdown />

        <button aria-label="Settings" className="p-2 text-muted-foreground hover:bg-gray-100 rounded-full transition-colors">
          <Settings className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 pl-1">
          <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-sm flex-shrink-0">
            {initials}
          </div>
          <div className="hidden lg:block leading-tight">
            <p className="text-sm font-semibold text-foreground">{user.name}</p>
            <p className="text-[11px] text-muted-foreground">{user.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
