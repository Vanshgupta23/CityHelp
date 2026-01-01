import { AdminLayout } from '@/components/layout/AdminLayout';
import { StatCard } from '@/components/shared/StatCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Users,
  ArrowRight
} from 'lucide-react';
import { dashboardStats, categoryStats, mockIssues } from '@/data/mockData';

export default function AdminDashboard() {
  const recentIssues = mockIssues.slice(0, 5);

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">Overview of city issue management</p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/admin/issues">
              View All Issues
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Issues"
            value={dashboardStats.admin.total}
            icon={<FileText className="w-6 h-6 text-primary" />}
            trend={`${dashboardStats.admin.thisWeek} this week`}
            trendUp
            iconBgColor="bg-primary/10"
          />
          <StatCard
            title="Pending"
            value={dashboardStats.admin.pending}
            icon={<Clock className="w-6 h-6 text-warning" />}
            iconBgColor="bg-warning/10"
          />
          <StatCard
            title="In Progress"
            value={dashboardStats.admin.inProgress}
            icon={<AlertCircle className="w-6 h-6 text-info" />}
            iconBgColor="bg-info/10"
          />
          <StatCard
            title="Resolved"
            value={dashboardStats.admin.resolved}
            icon={<CheckCircle2 className="w-6 h-6 text-accent" />}
            trend={dashboardStats.admin.avgResolutionTime}
            trendUp
            iconBgColor="bg-accent/10"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Issues by Category Chart Placeholder */}
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground mb-6">Issues by Category</h2>
            <div className="space-y-4">
              {categoryStats.map((stat) => {
                const percentage = (stat.count / dashboardStats.admin.total) * 100;
                return (
                  <div key={stat.category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{stat.category}</span>
                      <span className="text-sm text-muted-foreground">{stat.count}</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: stat.color
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Performance Stats */}
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground mb-6">Performance Overview</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">87%</p>
                <p className="text-sm text-muted-foreground">Resolution Rate</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">2,450</p>
                <p className="text-sm text-muted-foreground">Active Citizens</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <Clock className="w-8 h-8 text-warning mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">3.2 days</p>
                <p className="text-sm text-muted-foreground">Avg Resolution Time</p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <CheckCircle2 className="w-8 h-8 text-info mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">95%</p>
                <p className="text-sm text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Issues Table */}
        <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Recent Issues</h2>
              <Button variant="ghost" asChild>
                <Link to="/admin/issues">
                  View All
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{issue.id}</td>
                    <td className="px-6 py-4 text-sm text-foreground max-w-xs truncate">{issue.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground capitalize">{issue.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        issue.status === 'pending' ? 'bg-warning/20 text-warning' :
                        issue.status === 'in-progress' ? 'bg-info/20 text-info' :
                        'bg-accent/20 text-accent'
                      }`}>
                        {issue.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        issue.priority === 'high' ? 'bg-destructive/20 text-destructive' :
                        issue.priority === 'medium' ? 'bg-warning/20 text-warning' :
                        'bg-secondary text-secondary-foreground'
                      }`}>
                        {issue.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
