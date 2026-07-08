import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Badge } from '@/components/Badge';
import { Check, X, Bell, Info, Filter, CheckCircle2 } from 'lucide-react';
import notificationsData from '@/data/notifications.json';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('All');
  const [notifications, setNotifications] = useState(notificationsData);

  const tabs = ['All', 'Success', 'Warning', 'Error', 'Info'];

  const filteredNotifications = activeTab === 'All' 
    ? notifications 
    : notifications.filter(n => n.type.toLowerCase() === activeTab.toLowerCase());

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'error': return <X className="w-5 h-5 text-red-600" />;
      case 'warning': return <Bell className="w-5 h-5 text-yellow-600" />;
      case 'info': return <Info className="w-5 h-5 text-blue-600" />;
      default: return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  const getBgClass = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 dark:bg-green-900/30';
      case 'error': return 'bg-red-100 dark:bg-red-900/30';
      case 'warning': return 'bg-yellow-100 dark:bg-yellow-900/30';
      case 'info': return 'bg-blue-100 dark:bg-blue-900/30';
      default: return 'bg-primary/10';
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
            Notifications
            {unreadCount > 0 && (
              <span className="bg-primary text-primary-foreground text-sm py-0.5 px-2.5 rounded-full font-medium">
                {unreadCount} new
              </span>
            )}
          </h1>
          <p className="text-muted-foreground mt-1">Stay updated on your account activity</p>
        </div>
        
        <div className="flex gap-2">
          <button className="border border-input hover:bg-muted text-foreground px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button 
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
          >
            Mark all as read
          </button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-card-border shadow-sm flex flex-col overflow-hidden min-h-[600px]">
        {/* Tabs */}
        <div className="border-b border-border flex overflow-x-auto no-scrollbar bg-muted/10">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-20">
              <Bell className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">No notifications</p>
              <p className="text-sm mt-1">You're all caught up!</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredNotifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={cn(
                    "p-4 sm:p-6 transition-colors hover:bg-muted/30 flex gap-4 relative",
                    !notification.read ? "bg-primary/[0.02]" : ""
                  )}
                >
                  {!notification.read && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                  )}
                  
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1",
                    getBgClass(notification.type)
                  )}>
                    {getIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                      <div className="flex items-center gap-2">
                        <h3 className={cn("text-base font-semibold", !notification.read ? "text-foreground" : "text-foreground/80")}>
                          {notification.title}
                        </h3>
                        <Badge variant="outline" className="text-[10px] py-0 h-5 hidden sm:inline-flex capitalize">
                          {notification.category}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap font-medium">
                        {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    
                    <p className={cn("text-sm mb-3", !notification.read ? "text-foreground" : "text-muted-foreground")}>
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center gap-3">
                      {!notification.read ? (
                        <button 
                          onClick={() => toggleRead(notification.id)}
                          className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" /> Mark as read
                        </button>
                      ) : (
                        <button 
                          onClick={() => toggleRead(notification.id)}
                          className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                          Mark as unread
                        </button>
                      )}
                      
                      {notification.type === 'error' && (
                        <button className="text-xs font-medium text-red-600 hover:underline">
                          View error logs
                        </button>
                      )}
                      
                      {notification.category === 'campaign' && (
                        <button className="text-xs font-medium text-blue-600 hover:underline">
                          Go to campaign
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}