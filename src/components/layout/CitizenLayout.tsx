import { ReactNode } from 'react';
import { CitizenSidebar } from './CitizenSidebar';

interface CitizenLayoutProps {
  children: ReactNode;
}

export function CitizenLayout({ children }: CitizenLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <CitizenSidebar />
      <main className="ml-64 min-h-screen">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
