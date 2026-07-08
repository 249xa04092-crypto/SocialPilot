import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { ChartCard } from '@/components/ChartCard';
import { Badge } from '@/components/Badge';
import { SocialIcon } from '@/components/SocialIcon';
import { 
  FileText, Calendar as CalendarIcon, Megaphone, Users, 
  Plus, BarChart2, FileOutput, PenTool, LayoutTemplate 
} from 'lucide-react';
import usersData from '@/data/users.json';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import analyticsData from '@/data/analytics.json';
import postsData from '@/data/posts.json';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const COLORS = ['#E1306C', '#1877F2', '#0A66C2', '#FF0000', '#E60023'];

  // This Week Calendar mock
  const weekDays = [
    { day: 'Mon', date: '18', active: false },
    { day: 'Tue', date: '19', active: false },
    { day: 'Wed', date: '20', active: true },
    { day: 'Thu', date: '21', active: false },
    { day: 'Fri', date: '22', active: false },
    { day: 'Sat', date: '23', active: false },
    { day: 'Sun', date: '24', active: false },
  ];

  const user = usersData[0];

  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground">
          Welcome Back, {user.name} <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
        </h1>
        <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 w-fit shadow-sm transition-colors">
          <Plus className="w-4 h-4" /> Add Post +
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Posts" value="120" change={12.5} icon={FileText} variant="primary" />
        <StatCard title="Scheduled Posts" value="365" change={5.2} icon={CalendarIcon} variant="info" />
        <StatCard title="Active Campaigns" value="38" change={-2.4} icon={Megaphone} variant="warning" />
        <StatCard title="Connected Accounts" value="4" change={0} icon={Users} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ChartCard title="Engagement Overview" subtitle="Interactions across platforms">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analyticsData.engagementOverview} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip cursor={{ fill: 'hsl(var(--muted)/0.5)' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '20px' }} />
              <Bar dataKey="instagram" name="Instagram" fill="#E1306C" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="facebook" name="Facebook" fill="#1877F2" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="linkedin" name="LinkedIn" fill="#0A66C2" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Follower Growth" subtitle="Net audience increase">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analyticsData.followerGrowth} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip cursor={{ stroke: 'hsl(var(--border))' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '20px' }} />
              <Line yAxisId="left" type="monotone" dataKey="followers" name="Followers" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
              <Line yAxisId="right" type="monotone" dataKey="reach" name="Reach" stroke="hsl(var(--accent))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--accent))' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <ChartCard title="Platform Distribution" className="lg:col-span-1">
          <div className="relative h-full flex flex-col justify-center pb-8">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={analyticsData.platformDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {analyticsData.platformDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-[100px] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="text-2xl font-bold block leading-none">1.2K</span>
              <span className="text-[10px] text-muted-foreground">Total Posts</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 px-4 mt-2">
              {analyticsData.platformDistribution.map(item => (
                <div key={item.name} className="flex items-center gap-1.5 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <div className="lg:col-span-2 bg-card text-card-foreground rounded-xl border border-card-border shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Publishing Calendar</h3>
              <p className="text-xs text-muted-foreground mt-1">This week's schedule</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="published">Published</Badge>
              <Badge variant="scheduled">Scheduled</Badge>
              <Badge variant="draft">Drafts</Badge>
            </div>
          </div>
          
          <div className="flex-1 p-5 overflow-x-auto">
            <div className="min-w-[600px] flex gap-2">
              {weekDays.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col gap-3">
                  <div className={cn(
                    "text-center py-2 rounded-lg border",
                    day.active ? "bg-primary text-primary-foreground border-primary" : "bg-muted/50 border-transparent"
                  )}>
                    <div className={cn("text-xs font-medium opacity-80", day.active && "text-primary-foreground")}>{day.day}</div>
                    <div className="text-lg font-bold mt-0.5">{day.date}</div>
                  </div>
                  
                  <div className="flex-1 flex flex-col gap-2 min-h-[150px] bg-secondary/30 rounded-lg p-2 border border-border border-dashed">
                    {i === 2 && (
                      <>
                        <div className="bg-card p-2 rounded border shadow-sm border-l-4 border-l-blue-500 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-[10px] text-muted-foreground">10:00 AM</span>
                            <SocialIcon platform="facebook" size="sm" />
                          </div>
                          <p className="font-medium truncate">Flash Sale Annou...</p>
                        </div>
                        <div className="bg-card p-2 rounded border shadow-sm border-l-4 border-l-gray-400 text-xs opacity-70">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-[10px] text-muted-foreground">2:30 PM</span>
                            <SocialIcon platform="instagram" size="sm" colorful={false} />
                          </div>
                          <p className="font-medium truncate">Weekend Vibes (Draft)</p>
                        </div>
                      </>
                    )}
                    {i === 3 && (
                      <div className="bg-card p-2 rounded border shadow-sm border-l-4 border-l-blue-500 text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-[10px] text-muted-foreground">09:00 AM</span>
                          <SocialIcon platform="linkedin" size="sm" />
                        </div>
                        <p className="font-medium truncate">Webinar Registra...</p>
                      </div>
                    )}
                    {i === 0 && (
                      <div className="bg-card p-2 rounded border shadow-sm border-l-4 border-l-green-500 text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-[10px] text-muted-foreground">11:00 AM</span>
                          <div className="flex gap-1">
                            <SocialIcon platform="instagram" size="sm" />
                            <SocialIcon platform="facebook" size="sm" />
                          </div>
                        </div>
                        <p className="font-medium truncate">Summer Collect...</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-card-border p-4 shadow-sm">
        <h3 className="font-semibold mb-4 px-1">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border group">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <PenTool className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Create Post</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border group">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Schedule</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border group">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <BarChart2 className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Analytics</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border group">
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <FileOutput className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Reports</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-muted transition-colors border border-transparent hover:border-border group">
            <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <LayoutTemplate className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Campaign</span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}