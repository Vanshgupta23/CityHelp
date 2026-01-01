import { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockIssues, departments, technicians, Issue } from '@/data/mockData';
import { Search, UserPlus, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AssignIssuePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [department, setDepartment] = useState('');
  const [technician, setTechnician] = useState('');
  const [priority, setPriority] = useState('');
  const { toast } = useToast();

  const pendingIssues = mockIssues.filter(
    (issue) => 
      issue.status === 'pending' &&
      (issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       issue.id.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredTechnicians = technicians.filter(
    (tech) => !department || tech.department === department
  );

  const handleAssign = () => {
    if (!selectedIssue || !department || !technician || !priority) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before assigning.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Issue Assigned Successfully",
      description: `Issue ${selectedIssue.id} has been assigned to ${technicians.find(t => t.value === technician)?.label}.`,
    });

    setSelectedIssue(null);
    setDepartment('');
    setTechnician('');
    setPriority('');
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Assign Issues</h1>
          <p className="text-muted-foreground mt-1">
            Assign pending issues to departments and technicians
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pending Issues List */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
              <h2 className="text-lg font-semibold text-foreground mb-4">Pending Issues</h2>
              
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search pending issues..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {pendingIssues.map((issue) => (
                  <div
                    key={issue.id}
                    onClick={() => setSelectedIssue(issue)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                      selectedIssue?.id === issue.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border/50 hover:border-primary/50 hover:bg-secondary/50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{issue.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{issue.id}</p>
                      </div>
                      <Badge variant={
                        issue.priority === 'high' ? 'destructive' :
                        issue.priority === 'medium' ? 'warning' : 'secondary'
                      }>
                        {issue.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                      {issue.description}
                    </p>
                  </div>
                ))}

                {pendingIssues.length === 0 && (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-12 h-12 text-accent mx-auto mb-3" />
                    <p className="text-muted-foreground">No pending issues found</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Assignment Form */}
          <div>
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Assignment Details
                </CardTitle>
                <CardDescription>
                  {selectedIssue 
                    ? `Assigning: ${selectedIssue.title}`
                    : 'Select an issue from the list to assign'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedIssue ? (
                  <>
                    {/* Selected Issue Summary */}
                    <div className="bg-secondary/50 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-sm font-medium text-primary">{selectedIssue.id}</span>
                        <Badge variant="pending">Pending</Badge>
                      </div>
                      <p className="font-semibold text-foreground">{selectedIssue.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{selectedIssue.location.address}</p>
                    </div>

                    {/* Department Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="department">Department *</Label>
                      <Select value={department} onValueChange={setDepartment}>
                        <SelectTrigger id="department">
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.value} value={dept.value}>
                              {dept.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Technician Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="technician">Assign To *</Label>
                      <Select 
                        value={technician} 
                        onValueChange={setTechnician}
                        disabled={!department}
                      >
                        <SelectTrigger id="technician">
                          <SelectValue placeholder={department ? "Select technician" : "Select department first"} />
                        </SelectTrigger>
                        <SelectContent>
                          {filteredTechnicians.map((tech) => (
                            <SelectItem key={tech.value} value={tech.value}>
                              {tech.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Priority Selection */}
                    <div className="space-y-2">
                      <Label htmlFor="priority">Set Priority *</Label>
                      <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger id="priority">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => {
                          setSelectedIssue(null);
                          setDepartment('');
                          setTechnician('');
                          setPriority('');
                        }}
                      >
                        Cancel
                      </Button>
                      <Button 
                        variant="hero" 
                        className="flex-1"
                        onClick={handleAssign}
                      >
                        Assign Issue
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                      <UserPlus className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">
                      Select a pending issue from the list to assign it to a department and technician.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
