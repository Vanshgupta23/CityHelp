import { MapPin } from 'lucide-react';

interface MapPlaceholderProps {
  className?: string;
  lat?: number;
  lng?: number;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
}

export function MapPlaceholder({ 
  className = '', 
  lat, 
  lng,
  interactive = false 
}: MapPlaceholderProps) {
  return (
    <div className={`relative bg-secondary/50 rounded-2xl overflow-hidden ${className}`}>
      {/* Map Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Simulated streets */}
          <path d="M0 150 L400 150" stroke="currentColor" strokeWidth="3" className="text-muted-foreground/50" />
          <path d="M200 0 L200 300" stroke="currentColor" strokeWidth="3" className="text-muted-foreground/50" />
          <path d="M0 80 L400 220" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/30" />
          <path d="M100 0 L100 300" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground/30" />
          <path d="M300 0 L300 300" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground/30" />
        </svg>
      </div>
      
      {/* Center Pin */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative animate-bounce">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-foreground/20 rounded-full blur-sm" />
          <MapPin className="w-10 h-10 text-primary drop-shadow-lg" fill="currentColor" />
        </div>
      </div>
      
      {/* Coordinates Badge */}
      {lat && lng && (
        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-soft">
          <p className="text-xs font-medium text-muted-foreground">Coordinates</p>
          <p className="text-sm font-semibold text-foreground">
            {lat.toFixed(4)}, {lng.toFixed(4)}
          </p>
        </div>
      )}
      
      {/* Interactive Message */}
      {interactive && (
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-2 rounded-lg text-xs font-medium shadow-medium">
          Click to set location
        </div>
      )}
      
      {/* Map Controls Placeholder */}
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        <button className="w-8 h-8 bg-card rounded-lg shadow-soft flex items-center justify-center text-foreground font-bold hover:bg-secondary transition-colors">
          +
        </button>
        <button className="w-8 h-8 bg-card rounded-lg shadow-soft flex items-center justify-center text-foreground font-bold hover:bg-secondary transition-colors">
          −
        </button>
      </div>
    </div>
  );
}
