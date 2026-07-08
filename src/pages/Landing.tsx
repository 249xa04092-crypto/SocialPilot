import React from 'react';
import { Link, useLocation } from 'wouter';
import { CheckCircle2, PlayCircle, BarChart3, Users, Calendar, LayoutDashboard } from 'lucide-react';
import { SocialIcon } from '@/components/SocialIcon';
import { SocialPilotLogo } from '@/components/SocialPilotLogo';

export default function Landing() {
  const [_, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-background/80 backdrop-blur-md border-b border-border z-50 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SocialPilotLogo size={32} />
          <span className="font-bold text-xl tracking-tight">SocialPilot</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#solutions" className="hover:text-primary transition-colors">Solutions</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#resources" className="hover:text-primary transition-colors">Resources</a>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLocation('/login')}
            className="hidden sm:block text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            Log in
          </button>
          <button 
            onClick={() => setLocation('/register')}
            className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
          >
            Get Started →
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="space-y-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            SocialPilot 2.0 is now live
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            <span className="block text-foreground">Manage.</span>
            <span className="block text-foreground">Schedule.</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">Grow.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
            All Your Social Media in One Place. The most powerful platform for marketing teams to publish, analyze, and engage across every network.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => setLocation('/register')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-base font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105"
            >
              Get Started for Free →
            </button>
            <button className="px-8 py-4 rounded-full text-base font-bold bg-secondary text-secondary-foreground hover:bg-secondary/80 flex items-center justify-center gap-2 transition-colors">
              <PlayCircle className="w-5 h-5" /> Watch Demo
            </button>
          </div>
          
          <div className="pt-8 border-t border-border">
            <p className="text-sm font-medium text-muted-foreground mb-4">Supported Platforms</p>
            <div className="flex gap-4 flex-wrap">
              <SocialIcon platform="instagram" size="lg" />
              <SocialIcon platform="facebook" size="lg" />
              <SocialIcon platform="linkedin" size="lg" />
              <SocialIcon platform="twitter" size="lg" />
              <SocialIcon platform="youtube" size="lg" />
              <SocialIcon platform="pinterest" size="lg" />
            </div>
          </div>
        </div>
        
        <div className="relative lg:h-[600px] flex items-center justify-center">
          {/* Decorative background blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 via-purple-500/10 to-orange-500/20 blur-3xl -z-10 rounded-full"></div>
          
          {/* Mockup */}
          <div className="relative w-full max-w-lg bg-card rounded-2xl border border-card-border shadow-2xl shadow-primary/10 overflow-hidden transform lg:rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            {/* Topbar mock */}
            <div className="h-12 bg-muted/30 border-b border-border flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
            </div>
            
            <div className="p-6 space-y-6 bg-card">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">Engagement Overview</h3>
                  <p className="text-xs text-muted-foreground">Last 30 days performance</p>
                </div>
                <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  +12.5%
                </div>
              </div>
              
              <div className="h-40 flex items-end justify-between gap-2 px-2">
                {[40, 70, 45, 90, 65, 85, 120].map((h, i) => (
                  <div key={i} className="w-full bg-primary/20 rounded-t-sm relative group">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm transition-all duration-1000" 
                      style={{ height: `${h}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Total Followers</div>
                  <div className="text-xl font-bold">124.5K</div>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="text-xs text-muted-foreground mb-1">Total Reach</div>
                  <div className="text-xl font-bold">1.2M</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating badge */}
          <div className="absolute -right-6 top-20 bg-card p-4 rounded-xl border border-border shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold">Post Published</div>
                <div className="text-xs text-muted-foreground">Instagram & Facebook</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30 border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Dominate Social</h2>
            <p className="text-lg text-muted-foreground">A complete toolkit designed to save you time and maximize your brand's impact across all channels.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Calendar, title: "Smart Scheduling", desc: "Plan months of content in advance. Auto-publish to all platforms at the optimal times." },
              { icon: BarChart3, title: "Advanced Analytics", desc: "Deep dive into your performance with visual, easy-to-understand metrics and reports." },
              { icon: Users, title: "Team Collaboration", desc: "Work together seamlessly. Set up approval workflows and role-based permissions." },
              { icon: LayoutDashboard, title: "Content Calendar", desc: "A unified view of everything going out. Drag, drop, and reorganize with ease." }
            ].map((f, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-card-border shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {['AI-Powered Scheduling', 'Multi-Platform Publishing', 'Real-Time Tracking', 'Campaign Management', 'Performance Analytics', 'Reports Export', 'Asset Library', 'Competitor Analysis'].map(pill => (
              <span key={pill} className="px-5 py-2.5 bg-card border border-border rounded-full text-sm font-medium shadow-sm hover:border-primary/50 cursor-default transition-colors">
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <div className="bg-gradient-to-br from-primary to-purple-700 rounded-3xl p-12 md:p-20 shadow-2xl relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Grow Your Social Media?</h2>
            <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of marketers who use SocialPilot to scale their presence and save hours every week.
            </p>
            <button 
              onClick={() => setLocation('/register')}
              className="bg-white text-primary hover:bg-gray-50 px-8 py-4 rounded-full text-lg font-bold shadow-xl transition-transform hover:scale-105"
            >
              Start Your Free Trial →
            </button>
            <p className="mt-6 text-primary-foreground/60 text-sm">No credit card required. 14-day free trial.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-6 lg:px-12 text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <SocialPilotLogo size={24} />
              <span className="font-bold text-lg text-foreground tracking-tight">SocialPilot</span>
            </div>
            <p className="mb-4 text-sm max-w-xs">The ultimate tool for social media management. Build your brand across platforms.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Guides</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2024 SocialPilot Inc. All rights reserved.</p>
          <div className="flex gap-4">
            {/* simple social links */}
            <a href="#" className="hover:text-foreground"><SocialIcon platform="twitter" size="sm" colorful={false} /></a>
            <a href="#" className="hover:text-foreground"><SocialIcon platform="linkedin" size="sm" colorful={false} /></a>
            <a href="#" className="hover:text-foreground"><SocialIcon platform="instagram" size="sm" colorful={false} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}