import { CitizenLayout } from '@/components/layout/CitizenLayout';
import { StatCard } from '@/components/shared/StatCard';
import { IssueCard } from '@/components/shared/IssueCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  PlusCircle,
  ArrowRight
} from 'lucide-react';
import { mockIssues, dashboardStats } from '@/data/mockData';

export default function CitizenDashboard() {
  // Filter issues for this citizen (using Alice Johnson as demo user)
  const myIssues = mockIssues.filter(issue => issue.citizenName === 'Alice Johnson');
  const recentIssues = mockIssues.slice(0, 3);

  return (
    <CitizenLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, Alice!</h1>
            <p className="text-muted-foreground mt-1">Here's an overview of your reported issues</p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/citizen/report">
              <PlusCircle className="w-5 h-5 mr-2" />
              Report New Issue
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Reports"
            value={dashboardStats.citizen.total}
            icon={<FileText className="w-6 h-6 text-primary" />}
            iconBgColor="bg-primary/10"
          />
          <StatCard
            title="Pending"
            value={dashboardStats.citizen.pending}
            icon={<Clock className="w-6 h-6 text-warning" />}
            iconBgColor="bg-warning/10"
          />
          <StatCard
            title="In Progress"
            value={dashboardStats.citizen.inProgress}
            icon={<AlertCircle className="w-6 h-6 text-info" />}
            iconBgColor="bg-info/10"
          />
          <StatCard
            title="Resolved"
            value={dashboardStats.citizen.resolved}
            icon={<CheckCircle2 className="w-6 h-6 text-accent" />}
            iconBgColor="bg-accent/10"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link 
            to="/citizen/report"
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-200 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                <PlusCircle className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Report Issue</h3>
                <p className="text-sm text-muted-foreground">Submit a new problem report</p>
              </div>
            </div>
          </Link>
          
          <Link 
            to="/citizen/my-reports"
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-200 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-info/10 flex items-center justify-center group-hover:bg-info transition-colors">
                <FileText className="w-7 h-7 text-info group-hover:text-info-foreground transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">My Reports</h3>
                <p className="text-sm text-muted-foreground">View all your submissions</p>
              </div>
            </div>
          </Link>
          
          <Link 
            to="/citizen/notifications"
            className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-200 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors">
                <CheckCircle2 className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Notifications</h3>
                <p className="text-sm text-muted-foreground">Check status updates</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Issues */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">Recent Issues in Your Area</h2>
            <Button variant="ghost" asChild>
              <Link to="/citizen/my-reports">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>
      </div>
    </CitizenLayout>
  );
}
