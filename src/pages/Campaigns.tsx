import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { Badge } from '@/components/Badge';
import { SocialIcon } from '@/components/SocialIcon';
import campaignsData from '@/data/campaigns.json';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCheckbox, TablePagination } from '@/components/Table';
import { Target, TrendingUp, DollarSign, MousePointerClick, Plus, BarChart2 } from 'lucide-react';
import { format } from 'date-fns';

export default function Campaigns() {
  
  const stats = {
    total: campaignsData.length,
    active: campaignsData.filter(c => c.status === 'active').length,
    scheduled: campaignsData.filter(c => c.status === 'scheduled').length,
    completed: campaignsData.filter(c => c.status === 'completed').length,
  };

  const getObjectiveIcon = (obj: string) => {
    switch (obj) {
      case 'awareness': return <Target className="w-4 h-4" />;
      case 'engagement': return <TrendingUp className="w-4 h-4" />;
      case 'traffic': return <MousePointerClick className="w-4 h-4" />;
      case 'leads': return <DollarSign className="w-4 h-4" />;
      default: return <Target className="w-4 h-4" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Campaign Management</h1>
          <p className="text-muted-foreground mt-1">Track and optimize your multi-platform campaigns</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 w-fit shadow-sm">
          <Plus className="w-4 h-4" /> New Campaign +
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Campaigns" value={stats.total} icon={Target} variant="primary" />
        <StatCard title="Active Campaigns" value={stats.active} icon={TrendingUp} variant="success" />
        <StatCard title="Scheduled" value={stats.scheduled} icon={CalendarIcon} variant="info" />
        <StatCard title="Completed" value={stats.completed} icon={CheckCircle} variant="orange" />
      </div>

      <div className="bg-card rounded-xl border border-card-border shadow-sm flex flex-col">
        <div className="p-4 border-b border-border flex items-center justify-between bg-muted/20">
          <h3 className="font-semibold text-lg">All Campaigns</h3>
          <button className="text-sm font-medium text-primary flex items-center gap-1.5 hover:underline">
            <BarChart2 className="w-4 h-4" /> View Full Analytics
          </button>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 text-center"><TableCheckbox /></TableHead>
              <TableHead>Campaign Name</TableHead>
              <TableHead>Platforms</TableHead>
              <TableHead>Objective</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Performance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaignsData.map(campaign => (
              <TableRow key={campaign.id}>
                <TableCell className="text-center"><TableCheckbox /></TableCell>
                <TableCell>
                  <span className="font-medium">{campaign.name}</span>
                </TableCell>
                <TableCell>
                  <div className="flex -space-x-1">
                    {campaign.platforms.map((p, i) => (
                      <div key={i} className="rounded-full ring-2 ring-card relative z-10" style={{ zIndex: 10 - i }}>
                        <SocialIcon platform={p} size="sm" />
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground capitalize">
                    {getObjectiveIcon(campaign.objective)}
                    {campaign.objective}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div className="font-medium text-foreground">{format(new Date(campaign.startDate), 'MMM dd')} - {format(new Date(campaign.endDate), 'MMM dd')}</div>
                    <div className="text-xs text-muted-foreground">2024</div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-medium">${campaign.budget.toLocaleString()}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={campaign.status as any}>{campaign.status}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-1 w-32">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Reach</span>
                      <span className="font-medium text-primary">{(campaign.metrics.reach / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: `${Math.min(100, (campaign.metrics.reach / 500000) * 100)}%` }}></div>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination />
      </div>
    </DashboardLayout>
  );
}

// Temporary imports for the mock data components
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';