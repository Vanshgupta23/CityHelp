import { Link } from 'react-router-dom';
import { PublicNavbar } from '@/components/layout/PublicNavbar';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  ClipboardCheck, 
  Bell, 
  BarChart3, 
  Shield, 
  Clock,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Location-Based Reporting',
    description: 'Pin exact locations on the map for precise issue reporting and faster resolution.',
  },
  {
    icon: ClipboardCheck,
    title: 'Easy Submission',
    description: 'Submit reports in minutes with our intuitive form, photo uploads, and category selection.',
  },
  {
    icon: Bell,
    title: 'Real-Time Updates',
    description: 'Get notified instantly when your reported issue status changes or gets resolved.',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description: 'Monitor all your submitted issues and their current status in one dashboard.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your personal information is protected while enabling effective city communication.',
  },
  {
    icon: Clock,
    title: 'Fast Response',
    description: 'Issues are routed to the right department automatically for quicker resolution.',
  },
];

const stats = [
  { value: '10K+', label: 'Issues Resolved' },
  { value: '50K+', label: 'Active Citizens' },
  { value: '24hr', label: 'Avg Response Time' },
  { value: '95%', label: 'Satisfaction Rate' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <CheckCircle2 className="w-4 h-4" />
              Trusted by 50,000+ citizens
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight animate-slide-up">
              Report City Problems{' '}
              <span className="bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] bg-clip-text text-transparent">
                Easily
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Help make your city better. Report infrastructure issues, track their progress, 
              and get notified when they're resolved — all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/citizen/report">
                  Report an Issue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/citizen/dashboard">
                  View Dashboard
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center p-6 bg-card rounded-2xl shadow-soft border border-border/50 animate-scale-in"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform makes it simple for citizens to report issues and for city officials to manage and resolve them efficiently.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-card p-8 rounded-2xl shadow-soft border border-border/50 hover:shadow-medium transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(0,0%,100%)] mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg text-[hsl(0,0%,100%)]/90 mb-8 max-w-2xl mx-auto">
              Join thousands of citizens who are helping improve their communities every day.
            </p>
            <Button 
              size="xl" 
              className="bg-[hsl(0,0%,100%)] text-primary hover:bg-[hsl(0,0%,100%)]/90"
              asChild
            >
              <Link to="/citizen/report">
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(199,89%,48%)] flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[hsl(0,0%,100%)]" />
              </div>
              <span className="text-xl font-bold text-foreground">CityHelp</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 CityHelp. Making cities better, one report at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
