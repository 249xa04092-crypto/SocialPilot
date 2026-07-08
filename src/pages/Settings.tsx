import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { User, Shield, Bell, AppWindow, Globe, Moon, Sun } from 'lucide-react';

export default function Settings() {
  const [activeSection, setActiveSection] = useState('profile');
  
  const sections = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'security', name: 'Security & Auth', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'preferences', name: 'Preferences', icon: Globe },
    { id: 'connected', name: 'Connected Apps', icon: AppWindow },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences and configurations</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  activeSection === section.id 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <section.icon className={`w-5 h-5 ${activeSection === section.id ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                {section.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
          {activeSection === 'profile' && (
            <div className="bg-card rounded-xl border border-card-border shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold border-4 border-background shadow-md">
                  JO
                </div>
                <div className="space-y-2">
                  <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Change Avatar
                  </button>
                  <p className="text-xs text-muted-foreground">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <input type="text" defaultValue="James" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <input type="text" defaultValue="Olanrewaju" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <input type="email" defaultValue="james@socialpilot.io" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium">Bio</label>
                  <textarea rows={4} className="w-full px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" defaultValue="Marketing Director at SocialPilot. Passionate about growth and data-driven strategies."></textarea>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-border flex justify-end">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="bg-card rounded-xl border border-card-border shadow-sm p-6 space-y-8">
              <div>
                <h2 className="text-lg font-semibold mb-2">Change Password</h2>
                <p className="text-sm text-muted-foreground mb-6">Ensure your account is using a long, random password to stay secure.</p>
                
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <button className="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium transition-colors mt-2">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-border">
                <h2 className="text-lg font-semibold mb-2">Two-Factor Authentication (2FA)</h2>
                <p className="text-sm text-muted-foreground mb-6">Add additional security to your account using two factor authentication.</p>
                
                <div className="flex items-center justify-between p-4 border border-input rounded-xl bg-muted/20">
                  <div>
                    <h3 className="font-medium">Authenticator App</h3>
                    <p className="text-sm text-muted-foreground">Use an app like Google Authenticator to generate codes.</p>
                  </div>
                  <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'preferences' && (
            <div className="bg-card rounded-xl border border-card-border shadow-sm p-6 space-y-8">
              <h2 className="text-lg font-semibold mb-6">App Preferences</h2>
              
              <div className="space-y-6 max-w-xl">
                <div className="space-y-3">
                  <label className="text-sm font-medium">Language</label>
                  <select className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <option>English (US)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-medium">Timezone</label>
                  <select className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                    <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                    <option>(GMT+00:00) London</option>
                    <option>(GMT+01:00) Paris</option>
                  </select>
                  <p className="text-xs text-muted-foreground">Used for post scheduling and reporting.</p>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-medium">Default Dashboard View</label>
                  <select className="w-full h-10 px-3 py-2 bg-transparent border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <option>Overview</option>
                    <option>Publishing Calendar</option>
                    <option>Analytics</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-border flex justify-end">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}