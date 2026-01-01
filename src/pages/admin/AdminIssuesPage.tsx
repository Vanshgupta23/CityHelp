import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { MapPlaceholder } from '@/components/shared/MapPlaceholder';
import { mockIssues, categories, departments, technicians, Issue } from '@/data/mockData';
import { Search, Filter, MapPin, User, Phone, Mail, Calendar, X } from 'lucide-react';

export default function AdminIssuesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);

  const filteredIssues = mockIssues.filter((issue) => {
    const matchesSearch = issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         issue.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || issue.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || issue.category === categoryFilter;
    const matchesPriority = priorityFilter === 'all' || issue.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">All Issues</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all reported city issues
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by ID or title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.icon} {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredIssues.length} of {mockIssues.length} issues
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
              setCategoryFilter('all');
              setPriorityFilter('all');
            }}
          >
            <Filter className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
        </div>

        {/* Issues Table */}
        <div className="bg-card rounded-2xl border border-border/50 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredIssues.map((issue) => {
                  const category = categories.find(c => c.value === issue.category);
                  return (
                    <tr
                      key={issue.id}
                      className="hover:bg-secondary/30 transition-colors cursor-pointer"
                      onClick={() => setSelectedIssue(issue)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary">{issue.id}</td>
                      <td className="px-6 py-4 text-sm text-foreground max-w-xs truncate">{issue.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <span>{category?.icon}</span>
                          <span>{category?.label}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={
                          issue.status === 'pending' ? 'pending' :
                          issue.status === 'in-progress' ? 'inProgress' : 'resolved'
                        }>
                          {issue.status.replace('-', ' ')}
                        </Badge>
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                        {new Date(issue.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Button variant="ghost" size="sm">View</Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Issue Detail Drawer */}
      <Sheet open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
          {selectedIssue && (
            <>
              <SheetHeader>
                <div className="flex items-center justify-between">
                  <SheetTitle className="text-xl">{selectedIssue.id}</SheetTitle>
                  <Badge variant={
                    selectedIssue.status === 'pending' ? 'pending' :
                    selectedIssue.status === 'in-progress' ? 'inProgress' : 'resolved'
                  }>
                    {selectedIssue.status.replace('-', ' ')}
                  </Badge>
                </div>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Issue Info */}
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">{selectedIssue.title}</h3>
                  <p className="text-muted-foreground">{selectedIssue.description}</p>
                </div>

                {/* Category & Priority */}
                <div className="flex gap-4">
                  <div className="flex-1 bg-secondary/50 rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">Category</p>
                    <p className="font-medium text-foreground capitalize">{selectedIssue.category}</p>
                  </div>
                  <div className="flex-1 bg-secondary/50 rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">Priority</p>
                    <p className={`font-medium capitalize ${
                      selectedIssue.priority === 'high' ? 'text-destructive' :
                      selectedIssue.priority === 'medium' ? 'text-warning' :
                      'text-foreground'
                    }`}>
                      {selectedIssue.priority}
                    </p>
                  </div>
                </div>

                {/* Location Map */}
                <div>
                  <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location
                  </h4>
                  <MapPlaceholder 
                    className="h-[200px]" 
                    lat={selectedIssue.location.lat} 
                    lng={selectedIssue.location.lng} 
                  />
                  <p className="text-sm text-muted-foreground mt-2">{selectedIssue.location.address}</p>
                </div>

                {/* Photos */}
                {selectedIssue.photos.length > 0 && (
                  <div>
                    <h4 className="font-medium text-foreground mb-3">Photos</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedIssue.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Issue photo ${index + 1}`}
                          className="rounded-xl object-cover w-full h-32"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Citizen Info */}
                <div className="bg-secondary/50 rounded-xl p-4">
                  <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Reported By
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{selectedIssue.citizenName}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{selectedIssue.citizenEmail}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{selectedIssue.citizenPhone}</span>
                    </p>
                  </div>
                </div>

                {/* Timestamps */}
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Created: {formatDate(selectedIssue.createdAt)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-border">
                  {selectedIssue.status !== 'resolved' && (
                    <>
                      <Button variant="hero" className="flex-1">
                        {selectedIssue.status === 'pending' ? 'Assign Issue' : 'Mark Resolved'}
                      </Button>
                      {selectedIssue.status === 'pending' && (
                        <Button variant="outline" className="flex-1">
                          Start Progress
                        </Button>
                      )}
                    </>
                  )}
                  {selectedIssue.status === 'resolved' && (
                    <Button variant="success" className="flex-1" disabled>
                      Issue Resolved
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </AdminLayout>
  );
}
