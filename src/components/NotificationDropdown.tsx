import React, { useState } from 'react';
import { Bell, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import notificationsData from '@/data/notifications.json';
import { formatDistanceToNow } from 'date-fns';

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(notificationsData);

  const unreadCount = notifications.filter(n => !n.read).length;

  const toggleRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-card"></span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-card border border-border shadow-xl rounded-xl z-50 overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h3 className="font-semibold">Notifications</h3>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-xs text-primary hover:underline font-medium">
                  Mark all as read
                </button>
              )}
            </div>
            
            <div className="overflow-y-auto flex-1 p-2">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground text-sm">
                  No notifications
                </div>
              ) : (
                notifications.slice(0, 5).map(notification => (
                  <div 
                    key={notification.id} 
                    className={cn(
                      "p-3 mb-1 rounded-lg flex gap-3 transition-colors hover:bg-muted cursor-pointer relative",
                      !notification.read ? "bg-primary/5" : ""
                    )}
                    onClick={() => toggleRead(notification.id)}
                  >
                    {!notification.read && <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-r-md" />}
                    
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                      notification.type === 'success' ? "bg-green-100 text-green-600" :
                      notification.type === 'error' ? "bg-red-100 text-red-600" :
                      notification.type === 'warning' ? "bg-yellow-100 text-yellow-600" :
                      "bg-blue-100 text-blue-600"
                    )}>
                      {notification.type === 'success' ? <Check className="w-4 h-4" /> :
                       notification.type === 'error' ? <X className="w-4 h-4" /> :
                       <Bell className="w-4 h-4" />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <p className={cn("text-sm font-medium truncate pr-2", !notification.read ? "text-foreground" : "text-muted-foreground")}>
                          {notification.title}
                        </p>
                        <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                          {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                        {notification.message}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="p-3 border-t border-border text-center">
              <button className="text-sm text-primary font-medium hover:underline w-full">
                View all notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}