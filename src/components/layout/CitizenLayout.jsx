import { CitizenSidebar } from './CitizenSidebar';

export function CitizenLayout({ children }) {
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