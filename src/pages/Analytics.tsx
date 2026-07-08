import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { ChartCard } from '@/components/ChartCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area 
} from 'recharts';
import analyticsData from '@/data/analytics.json';
import { Eye, TrendingUp, Users, MousePointerClick, Download } from 'lucide-react';

export default function Analytics() {
  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track performance across all your social media accounts</p>
        </div>
        <button className="border border-input hover:bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 w-fit shadow-sm">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Engagement" value={(analyticsData.summary.totalEngagement / 1000).toFixed(1) + 'k'} change={12.5} icon={TrendingUp} variant="primary" />
        <StatCard title="Total Reach" value={(analyticsData.summary.totalReach / 1000000).toFixed(1) + 'M'} change={8.2} icon={Eye} variant="info" />
        <StatCard title="Total Impressions" value={(analyticsData.summary.impressions / 1000000).toFixed(1) + 'M'} change={4.1} icon={Users} variant="success" />
        <StatCard title="Engagement Rate" value={analyticsData.summary.engagementRate + '%'} change={-1.2} icon={MousePointerClick} variant="warning" />
      </div>

      <ChartCard title="Cross-Platform Engagement Trend" className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analyticsData.engagementOverview} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorIg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E1306C" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#E1306C" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorFb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1877F2" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#1877F2" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '20px' }} />
            <Area type="monotone" dataKey="instagram" name="Instagram" stroke="#E1306C" fillOpacity={1} fill="url(#colorIg)" strokeWidth={2} />
            <Area type="monotone" dataKey="facebook" name="Facebook" stroke="#1877F2" fillOpacity={1} fill="url(#colorFb)" strokeWidth={2} />
            <Area type="monotone" dataKey="linkedin" name="LinkedIn" stroke="#0A66C2" fillOpacity={0} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-card rounded-xl border border-card-border shadow-sm p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10" />
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Audience Growth</p>
            <h3 className="text-4xl font-bold tracking-tight mb-2">47,000</h3>
            <p className="text-sm text-green-600 font-medium">+15% vs previous period</p>
          </div>
          
          <div className="mt-8 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.followerGrowth} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Bar dataKey="followers" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-card-border shadow-sm p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-10 -mt-10" />
          
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">Average Reach</p>
            <h3 className="text-4xl font-bold tracking-tight mb-2">18.4k</h3>
            <p className="text-sm text-green-600 font-medium">+8% vs previous period</p>
          </div>
          
          <div className="mt-8 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.followerGrowth} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <Bar dataKey="reach" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}