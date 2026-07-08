import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { Badge } from '@/components/Badge';
import { SocialIcon } from '@/components/SocialIcon';
import postsData from '@/data/posts.json';
import { Calendar as CalendarIcon, CheckCircle, Clock, FileText, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date('2024-05-15T12:00:00Z'));
  const [activeTab, setActiveTab] = useState('queue');

  const stats = {
    total: postsData.length,
    scheduled: postsData.filter(p => p.status === 'scheduled').length,
    published: postsData.filter(p => p.status === 'published').length,
    pending: postsData.filter(p => p.status === 'pending_approval' || p.status === 'draft').length,
  };

  const getDaysInMonth = () => {
    const days = [];
    const startDate = startOfWeek(new Date(currentDate.getFullYear(), currentDate.getMonth(), 1));
    for (let i = 0; i < 35; i++) {
      days.push(addDays(startDate, i));
    }
    return days;
  };

  const calendarDays = getDaysInMonth();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Content Calendar</h1>
          <p className="text-muted-foreground mt-1">Plan, schedule, and visualize your upcoming posts</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 w-fit shadow-sm">
          <Plus className="w-4 h-4" /> Add Post
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Posts" value={stats.total} icon={FileText} variant="primary" />
        <StatCard title="Scheduled" value={stats.scheduled} icon={CalendarIcon} variant="info" />
        <StatCard title="Published" value={stats.published} icon={CheckCircle} variant="success" />
        <StatCard title="Pending" value={stats.pending} icon={Clock} variant="warning" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Main Calendar Area */}
        <div className="xl:col-span-3 bg-card border border-card-border rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/10">
            <div className="flex items-center gap-4">
              <div className="flex bg-muted/50 rounded-lg p-1 border border-input">
                <button className="px-3 py-1.5 text-sm font-medium bg-background shadow-sm rounded-md text-foreground">Monthly</button>
                <button className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">Weekly</button>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 border border-input rounded-md hover:bg-muted transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h2 className="text-lg font-semibold min-w-[140px] text-center">
                {format(currentDate, 'MMMM yyyy')}
              </h2>
              <button className="p-2 border border-input rounded-md hover:bg-muted transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex gap-2">
              <Badge variant="published">Published</Badge>
              <Badge variant="scheduled">Scheduled</Badge>
              <Badge variant="draft">Drafts</Badge>
            </div>
          </div>
          
          <div className="flex-1 p-4">
            <div className="grid grid-cols-7 gap-2 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2 uppercase tracking-wider">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((date, i) => {
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                const isToday = isSameDay(date, new Date('2024-05-15T12:00:00Z')); // Mocking "today"
                const dayPosts = postsData.filter(p => 
                  (p.scheduledAt && isSameDay(new Date(p.scheduledAt), date)) || 
                  (p.publishedAt && isSameDay(new Date(p.publishedAt), date))
                );

                return (
                  <div 
                    key={i} 
                    className={`min-h-[100px] border rounded-lg p-2 transition-colors hover:border-primary/50 flex flex-col ${
                      isCurrentMonth ? 'bg-card border-border' : 'bg-muted/30 border-transparent opacity-50'
                    } ${isToday ? 'ring-2 ring-primary border-transparent' : ''}`}
                  >
                    <div className={`text-right text-xs font-medium mb-1 ${isToday ? 'text-primary' : 'text-muted-foreground'}`}>
                      {format(date, 'd')}
                    </div>
                    <div className="flex-1 flex flex-col gap-1 overflow-y-auto no-scrollbar">
                      {dayPosts.map(post => (
                        <div 
                          key={post.id} 
                          className={`text-[10px] p-1.5 rounded border-l-2 flex justify-between items-center cursor-pointer hover:opacity-80 transition-opacity ${
                            post.status === 'published' ? 'bg-green-50 border-l-green-500 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                            post.status === 'scheduled' ? 'bg-blue-50 border-l-blue-500 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' :
                            post.status === 'failed' ? 'bg-red-50 border-l-red-500 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                            'bg-gray-50 border-l-gray-500 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                          }`}
                        >
                          <span className="truncate flex-1 pr-1 font-medium">{format(new Date(post.scheduledAt || post.publishedAt || ''), 'h:mm a')}</span>
                          <div className="flex -space-x-1 flex-shrink-0">
                            {post.platform.slice(0, 2).map((p, idx) => (
                              <SocialIcon key={idx} platform={p} size="sm" colorful={false} className="w-3 h-3 bg-transparent text-current" />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="xl:col-span-1 bg-card border border-card-border rounded-xl shadow-sm flex flex-col overflow-hidden max-h-[800px]">
          <div className="p-4 border-b border-border bg-muted/10">
            <h3 className="font-semibold text-lg">Drafts & Ideas</h3>
          </div>
          
          <div className="flex border-b border-border">
            <button 
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'queue' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}
              onClick={() => setActiveTab('queue')}
            >
              Queue
            </button>
            <button 
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'drafts' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}
              onClick={() => setActiveTab('drafts')}
            >
              Drafts
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {postsData.filter(p => activeTab === 'queue' ? p.status === 'scheduled' : p.status === 'draft' || p.status === 'pending_approval').map(post => (
              <div key={post.id} className="border border-border rounded-lg p-3 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-1.5">
                    {post.platform.map((p, i) => (
                      <SocialIcon key={i} platform={p} size="sm" />
                    ))}
                  </div>
                  <Badge variant={post.status as any}>{post.status.replace('_', ' ')}</Badge>
                </div>
                <h4 className="font-medium text-sm line-clamp-1 mb-1 group-hover:text-primary transition-colors">{post.title}</h4>
                {post.scheduledAt && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {format(new Date(post.scheduledAt), 'MMM dd, h:mm a')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}