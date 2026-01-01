import { useState } from 'react';
import { CitizenLayout } from '@/components/layout/CitizenLayout';
import { MapPlaceholder } from '@/components/shared/MapPlaceholder';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { categories } from '@/data/mockData';
import { Upload, MapPin, CheckCircle2, X } from 'lucide-react';

export default function ReportIssuePage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    address: '',
    lat: '40.7128',
    lng: '-74.0060',
    photos: [] as string[],
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setShowSuccess(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      address: '',
      lat: '40.7128',
      lng: '-74.0060',
      photos: [],
    });
    setUploadedFiles([]);
    setShowSuccess(false);
  };

  return (
    <CitizenLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Report an Issue</h1>
          <p className="text-muted-foreground mt-1">
            Help improve your city by reporting infrastructure problems
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Map Section */}
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Select Location
            </h2>
            <MapPlaceholder 
              className="h-[300px] mb-4" 
              lat={parseFloat(formData.lat)} 
              lng={parseFloat(formData.lng)}
              interactive
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <Label htmlFor="lat">Latitude</Label>
                <Input
                  id="lat"
                  value={formData.lat}
                  onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                  placeholder="40.7128"
                  className="mt-1.5"
                />
              </div>
              <div className="md:col-span-1">
                <Label htmlFor="lng">Longitude</Label>
                <Input
                  id="lng"
                  value={formData.lng}
                  onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                  placeholder="-74.0060"
                  className="mt-1.5"
                />
              </div>
              <div className="md:col-span-1">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="123 Main Street"
                  className="mt-1.5"
                />
              </div>
            </div>
          </div>

          {/* Issue Details */}
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground mb-4">Issue Details</h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <span className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span>{cat.label}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Issue Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Brief description of the issue"
                  className="mt-1.5"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Please provide as much detail as possible about the issue..."
                  className="mt-1.5 min-h-[120px]"
                  required
                />
              </div>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground mb-4">Upload Photos</h2>
            
            <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="photos"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label htmlFor="photos" className="cursor-pointer">
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-foreground font-medium">Click to upload photos</p>
                <p className="text-sm text-muted-foreground mt-1">PNG, JPG up to 10MB each</p>
              </label>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="flex flex-wrap gap-4 mt-4">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="relative group">
                    <div className="w-24 h-24 rounded-lg bg-secondary flex items-center justify-center">
                      <span className="text-xs text-muted-foreground truncate px-2">{file.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={resetForm}>
              Clear Form
            </Button>
            <Button type="submit" variant="hero" size="lg">
              Submit Report
            </Button>
          </div>
        </form>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <DialogTitle className="text-2xl">Report Submitted!</DialogTitle>
            <DialogDescription className="text-base">
              Thank you for reporting this issue. Your report has been assigned ID <strong>ISS-008</strong> and will be reviewed by our team shortly.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 mt-4">
            <Button variant="hero" onClick={() => { resetForm(); }}>
              Submit Another Report
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '/citizen/my-reports'}>
              View My Reports
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </CitizenLayout>
  );
}
