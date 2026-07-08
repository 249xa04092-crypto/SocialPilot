import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { ChartCard } from '@/components/ChartCard';
import { StatCard } from '@/components/StatCard';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TablePagination } from '@/components/Table';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from 'recharts';
import analyticsData from '@/data/analytics.json';
import { Download, Printer, Filter } from 'lucide-react';
import { format } from 'date-fns';

export default function Reports() {
  const [activeTab, setActiveTab] = useState('Engagement');
  const tabs = ['Engagement', 'Campaigns', 'Audience Growth', 'Publishing'];

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-1">Generate and export beautiful data reports</p>
        </div>
        <div className="flex gap-2">
          <button className="border border-input hover:bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm bg-card">
            <Printer className="w-4 h-4" /> Print PDF
          </button>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm">
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-card-border p-3 shadow-sm flex flex-col lg:flex-row gap-3">
        <div className="flex flex-wrap gap-3 w-full">
          <div className="flex-1 min-w-[200px] border border-input rounded-lg flex items-center overflow-hidden bg-muted/50">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors text-center ${
                  activeTab === tab 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-muted text-muted-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <select className="h-10 px-3 py-2 bg-muted/50 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[150px]">
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Quarter</option>
            <option>Custom Range...</option>
          </select>
          
          <button className="h-10 px-4 py-2 border border-input rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-muted transition-colors bg-card">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      <ChartCard title={`${activeTab} Overview`} className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'Audience Growth' ? (
            <LineChart data={analyticsData.followerGrowth} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip cursor={{ stroke: 'hsl(var(--border))' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '20px' }} />
              <Line type="monotone" dataKey="followers" name="Followers" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          ) : (
            <BarChart data={analyticsData.engagementOverview} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <Tooltip cursor={{ fill: 'hsl(var(--muted)/0.5)' }} contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: '20px' }} />
              <Bar dataKey="instagram" name="Instagram" fill="#E1306C" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="facebook" name="Facebook" fill="#1877F2" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="linkedin" name="LinkedIn" fill="#0A66C2" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="youtube" name="YouTube" fill="#FF0000" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </ChartCard>

      <div className="bg-card rounded-xl border border-card-border shadow-sm overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-semibold text-lg">Top Performing Assets</h3>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Engagement</TableHead>
              <TableHead>Reach</TableHead>
              <TableHead>Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {analyticsData.topPosts.map(post => (
              <TableRow key={post.id}>
                <TableCell className="font-medium">{post.title}</TableCell>
                <TableCell className="capitalize">{post.platform}</TableCell>
                <TableCell className="font-medium text-primary">{post.engagement}</TableCell>
                <TableCell>{post.reach}</TableCell>
                <TableCell>
                  <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded text-xs font-bold">
                    4.8%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DashboardLayout>
  );
}