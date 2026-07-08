import React from 'react';
import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Megaphone,
  Users,
  BarChart2,
  FileOutput,
  Bell,
  UsersRound,
  Settings,
  HelpCircle,
  LogOut,
  AlignLeft,
} from 'lucide-react';
import { SocialPilotLogo } from './SocialPilotLogo';
import notificationsData from '@/data/notifications.json';

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (v: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (v: boolean) => void;
}

export function Sidebar({ isMobileOpen, setIsMobileOpen, isCollapsed, setIsCollapsed }: SidebarProps) {
  const [location] = useLocation();
  const unreadCount = notificationsData.filter((n) => !n.read).length;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Calendar', icon: Calendar, path: '/calendar' },
    { name: 'Posts', icon: FileText, path: '/posts' },
    { name: 'Campaign', icon: Megaphone, path: '/campaigns' },
    { name: 'Accounts', icon: Users, path: '/accounts' },
    { name: 'Analytics', icon: BarChart2, path: '/analytics' },
    { name: 'Reports', icon: FileOutput, path: '/reports' },
    { name: 'Notifications', icon: Bell, path: '/notifications', badge: unreadCount },
    { name: 'Team', icon: UsersRound, path: '/team' },
  ];

  const generalItems = [
    { name: 'Settings', icon: Settings, path: '/settings' },
    { name: 'Help', icon: HelpCircle, path: '/help' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed md:sticky top-0 left-0 h-[100dvh] bg-white border-r border-sidebar-border z-50 flex flex-col transition-all duration-300',
          isCollapsed ? 'w-[72px]' : 'w-60',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        {/* Logo area */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-sidebar-border">
          <Link
            href="/dashboard"
            className={cn('flex items-center gap-2.5 overflow-hidden', isCollapsed && 'justify-center w-full')}
          >
            <SocialPilotLogo size={32} />
            {!isCollapsed && (
              <span className="font-bold text-[17px] tracking-tight whitespace-nowrap text-foreground">
                SocialPilot
              </span>
            )}
          </Link>

          {!isCollapsed && (
            <button
              aria-label="Collapse sidebar"
              className="hidden md:flex p-1.5 text-muted-foreground hover:bg-gray-100 rounded-md"
              onClick={() => setIsCollapsed(true)}
            >
              <AlignLeft className="w-4 h-4" />
            </button>
          )}
          {isCollapsed && (
            <button
              aria-label="Expand sidebar"
              className="hidden md:flex absolute right-0 top-4 -mr-3 w-6 h-6 bg-white border border-border rounded-full items-center justify-center text-muted-foreground hover:bg-gray-100 shadow-sm"
              onClick={() => setIsCollapsed(false)}
            >
              <AlignLeft className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-5 no-scrollbar">
          {/* MENU section */}
          <div className="px-3">
            {!isCollapsed && (
              <p className="px-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-2">
                Menu
              </p>
            )}
            <nav className="flex flex-col gap-0.5">
              {menuItems.map((item) => {
                const isActive = location === item.path || location.startsWith(item.path + '/');
                return (
                  <Link key={item.name} href={item.path} onClick={() => setIsMobileOpen(false)}>
                    <div
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 relative group',
                        isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-foreground'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'w-[18px] h-[18px] flex-shrink-0',
                          isActive ? 'text-white' : 'text-gray-500 group-hover:text-foreground'
                        )}
                      />
                      {!isCollapsed && (
                        <span className={cn('text-sm font-medium whitespace-nowrap', isActive ? 'text-white' : '')}>
                          {item.name}
                        </span>
                      )}

                      {/* Badge */}
                      {!isCollapsed && item.badge && item.badge > 0 && (
                        <span
                          className={cn(
                            'ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full',
                            isActive ? 'bg-white/25 text-white' : 'bg-primary/10 text-primary'
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                      {isCollapsed && item.badge && item.badge > 0 && (
                        <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-red-500" />
                      )}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* GENERAL section */}
          <div className="px-3 mt-auto">
            {!isCollapsed && (
              <p className="px-2 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.1em] mb-2">
                General
              </p>
            )}
            <nav className="flex flex-col gap-0.5">
              {generalItems.map((item) => {
                const isActive = location === item.path;
                return (
                  <Link key={item.name} href={item.path} onClick={() => setIsMobileOpen(false)}>
                    <div
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 group',
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-foreground'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'w-[18px] h-[18px] flex-shrink-0',
                          isActive ? 'text-white' : 'text-gray-500 group-hover:text-foreground'
                        )}
                      />
                      {!isCollapsed && (
                        <span className={cn('text-sm font-medium whitespace-nowrap', isActive ? 'text-white' : '')}>
                          {item.name}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}

              <Link href="/login" onClick={() => setIsMobileOpen(false)}>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-150 text-red-500 hover:bg-red-50 group">
                  <LogOut className="w-[18px] h-[18px] flex-shrink-0 text-red-400 group-hover:text-red-500" />
                  {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">Logout</span>}
                </div>
              </Link>
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}
