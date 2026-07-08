import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Badge } from '@/components/Badge';
import teamData from '@/data/team.json';
import { UserPlus, MoreVertical, Mail, Shield, ShieldAlert, Key } from 'lucide-react';
import { format } from 'date-fns';

export default function Team() {
  
  const stats = {
    total: teamData.length,
    active: teamData.filter(m => m.status === 'active').length,
    invited: teamData.filter(m => m.status === 'invited').length,
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground mt-1">Manage team access, roles, and permissions</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 w-fit shadow-sm">
          <UserPlus className="w-4 h-4" /> Invite Member
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-card p-5 rounded-xl border border-card-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Members</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
        </div>
        <div className="bg-card p-5 rounded-xl border border-card-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded-full flex items-center justify-center">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Active Users</p>
            <p className="text-2xl font-bold">{stats.active}</p>
          </div>
        </div>
        <div className="bg-card p-5 rounded-xl border border-card-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full flex items-center justify-center">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Pending Invites</p>
            <p className="text-2xl font-bold">{stats.invited}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {teamData.map(member => (
          <div key={member.id} className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                  </div>
                </div>
                <button className="text-muted-foreground hover:bg-secondary p-1 rounded">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-6">
                <Badge variant={member.role === 'Administrator' ? ('primary' as any) : 'outline'}>
                  {member.role}
                </Badge>
                <Badge variant={member.status === 'active' ? 'success' : 'warning'}>
                  {member.status === 'active' ? 'Active' : 'Invited'}
                </Badge>
              </div>

              <div className="space-y-3 mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Permissions</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.permissions.createPost ? 'bg-green-500' : 'bg-muted'}`} />
                    <span className={member.permissions.createPost ? 'text-foreground' : 'text-muted-foreground'}>Create Posts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.permissions.manageCampaigns ? 'bg-green-500' : 'bg-muted'}`} />
                    <span className={member.permissions.manageCampaigns ? 'text-foreground' : 'text-muted-foreground'}>Campaigns</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.permissions.viewAnalytics ? 'bg-green-500' : 'bg-muted'}`} />
                    <span className={member.permissions.viewAnalytics ? 'text-foreground' : 'text-muted-foreground'}>Analytics</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.permissions.manageTeam ? 'bg-green-500' : 'bg-muted'}`} />
                    <span className={member.permissions.manageTeam ? 'text-foreground' : 'text-muted-foreground'}>Team Admin</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="px-5 py-3 border-t border-border bg-muted/10 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                Joined {format(new Date(member.joinedAt), 'MMM dd, yyyy')}
              </span>
              
              <div className="flex gap-2">
                <button className="text-xs font-medium text-foreground hover:bg-secondary px-3 py-1.5 rounded-md transition-colors border border-input bg-card">
                  Edit Role
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}