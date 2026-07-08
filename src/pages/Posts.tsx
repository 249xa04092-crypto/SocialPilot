import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCheckbox, TablePagination } from '@/components/Table';
import { Badge } from '@/components/Badge';
import { SocialIcon } from '@/components/SocialIcon';
import postsData from '@/data/posts.json';
import { Search, Filter, Calendar as CalendarIcon, MoreHorizontal, Edit, Trash2, Eye, Plus, LayoutTemplate } from 'lucide-react';
import { format } from 'date-fns';

export default function Posts() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
  
  const tabs = [
    { name: 'All', count: postsData.length },
    { name: 'Scheduled', count: postsData.filter(p => p.status === 'scheduled').length },
    { name: 'Published', count: postsData.filter(p => p.status === 'published').length },
    { name: 'Drafts', count: postsData.filter(p => p.status === 'draft').length },
    { name: 'Failed', count: postsData.filter(p => p.status === 'failed').length },
  ];

  const filteredPosts = activeTab === 'All' 
    ? postsData 
    : postsData.filter(p => p.status.toLowerCase() === activeTab.toLowerCase().replace('s', ''));

  const toggleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedPosts(filteredPosts.map(p => p.id));
    } else {
      setSelectedPosts([]);
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedPosts.includes(id)) {
      setSelectedPosts(selectedPosts.filter(pId => pId !== id));
    } else {
      setSelectedPosts([...selectedPosts, id]);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Content Calendar</h1>
          <p className="text-muted-foreground mt-1">Manage and schedule all your social media content</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 w-fit">
          <Plus className="w-4 h-4" /> Create Post
        </button>
      </div>

      {/* Filters Row */}
      <div className="bg-card rounded-xl border border-card-border p-3 shadow-sm flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search posts..." 
            className="w-full h-10 pl-9 pr-4 bg-muted/50 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        
        <div className="flex flex-wrap gap-3">
          <select className="h-10 px-3 py-2 bg-muted/50 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Platforms</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>LinkedIn</option>
          </select>
          <select className="h-10 px-3 py-2 bg-muted/50 border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
            <option>All Campaigns</option>
            <option>Summer Launch</option>
            <option>Product Updates</option>
          </select>
          <button className="h-10 px-4 py-2 border border-input rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-muted transition-colors">
            <CalendarIcon className="w-4 h-4" /> Date Range
          </button>
          <button className="h-10 w-10 border border-input rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-card rounded-xl border border-card-border shadow-sm flex flex-col">
        {/* Tabs */}
        <div className="border-b border-border flex overflow-x-auto no-scrollbar">
          {tabs.map(tab => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === tab.name 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
              }`}
            >
              {tab.name}
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab.name ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Bulk Actions Bar */}
        {selectedPosts.length > 0 && (
          <div className="bg-primary/5 border-b border-primary/20 px-4 py-3 flex items-center justify-between">
            <span className="text-sm font-medium text-primary">{selectedPosts.length} posts selected</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-xs font-medium border border-primary/20 bg-white dark:bg-black rounded text-primary hover:bg-primary/10 transition-colors">Publish Now</button>
              <button className="px-3 py-1.5 text-xs font-medium border border-destructive/20 bg-white dark:bg-black rounded text-destructive hover:bg-destructive/10 transition-colors">Delete</button>
            </div>
          </div>
        )}

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 text-center">
                <TableCheckbox 
                  checked={selectedPosts.length === filteredPosts.length && filteredPosts.length > 0} 
                  onChange={toggleSelectAll} 
                />
              </TableHead>
              <TableHead>Post Details</TableHead>
              <TableHead>Platforms</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-20"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPosts.map(post => (
              <TableRow key={post.id}>
                <TableCell className="text-center">
                  <TableCheckbox 
                    checked={selectedPosts.includes(post.id)}
                    onChange={() => toggleSelect(post.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex gap-3 items-center max-w-sm">
                    <div className="w-12 h-12 rounded bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
                      <LayoutTemplate className="w-5 h-5 opacity-50" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground line-clamp-1">{post.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{post.content}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex -space-x-1">
                    {post.platform.map((p, i) => (
                      <div key={i} className="rounded-full ring-2 ring-card relative z-10" style={{ zIndex: 10 - i }}>
                        <SocialIcon platform={p} size="sm" />
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">{post.campaign}</span>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {post.scheduledAt || post.publishedAt ? (
                      <>
                        <div className="font-medium text-foreground">
                          {format(new Date(post.scheduledAt || post.publishedAt || ''), 'MMM dd, yyyy')}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {format(new Date(post.scheduledAt || post.publishedAt || ''), 'hh:mm a')}
                        </div>
                      </>
                    ) : (
                      <span className="text-muted-foreground italic">No date set</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={post.status as any}>{post.status.replace('_', ' ')}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 justify-end">
                    <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            
            {filteredPosts.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-40 text-center text-muted-foreground">
                  No posts found matching the current filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
        <TablePagination />
      </div>
    </DashboardLayout>
  );
}