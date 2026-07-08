import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { SocialIcon } from '@/components/SocialIcon';
import { Badge } from '@/components/Badge';
import { StatCard } from '@/components/StatCard';
import accountsData from '@/data/accounts.json';
import { Users, Link as LinkIcon, AlertTriangle, CheckCircle, Plus, RefreshCw, Settings2, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function Accounts() {
  
  const stats = {
    total: accountsData.length,
    active: accountsData.filter(a => a.status === 'connected').length,
    expired: accountsData.filter(a => a.status === 'expired').length,
    pending: accountsData.filter(a => a.status === 'pending').length,
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Social Accounts</h1>
          <p className="text-muted-foreground mt-1">Manage your connected profiles and permissions</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 w-fit shadow-sm">
          <Plus className="w-4 h-4" /> Connect Account +
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Connected Accounts" value={stats.total} icon={LinkIcon} variant="primary" />
        <StatCard title="Active & Syncing" value={stats.active} icon={CheckCircle} variant="success" />
        <StatCard title="Expired Tokens" value={stats.expired} icon={AlertTriangle} variant="danger" />
        <StatCard title="Pending Auth" value={stats.pending} icon={RefreshCw} variant="warning" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {accountsData.map(account => (
          <div key={account.id} className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md hover:border-primary/20 group">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3 items-center">
                  <SocialIcon platform={account.platform} size="lg" />
                  <div>
                    <h3 className="font-semibold text-foreground line-clamp-1">{account.displayName}</h3>
                    <p className="text-sm text-muted-foreground">{account.handle}</p>
                  </div>
                </div>
                <Badge variant={account.status as any}>{account.status}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-muted/40 rounded-lg">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Followers</p>
                  <p className="font-semibold">{(account.followers / 1000).toFixed(1)}k</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Total Posts</p>
                  <p className="font-semibold">{account.posts}</p>
                </div>
              </div>
              
              {account.status === 'expired' && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 rounded-lg text-xs flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <p>Authentication token has expired. Please reconnect to resume publishing.</p>
                </div>
              )}
              
            </div>
            
            <div className="px-5 py-3 border-t border-border bg-muted/10 flex items-center justify-between">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Synced {formatDistanceToNow(new Date(account.lastSync))} ago
              </span>
              
              <div className="flex gap-2">
                {account.status === 'expired' ? (
                  <button className="text-xs font-medium text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-md transition-colors">
                    Reconnect
                  </button>
                ) : (
                  <>
                    <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors" title="Settings">
                      <Settings2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="View Profile">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {/* Empty state add card */}
        <div className="bg-transparent border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-center p-8 min-h-[250px] hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group">
          <div className="w-14 h-14 bg-muted rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">Connect New Platform</h3>
          <p className="text-sm text-muted-foreground max-w-[200px]">Link a new social media profile to start scheduling posts.</p>
        </div>
      </div>
    </DashboardLayout>
  );
}