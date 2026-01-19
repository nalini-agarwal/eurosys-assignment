import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="flex-1 overflow-x-hidden bg-[radial-gradient(ellipse_at_0%_0%,rgba(240,165,0,0.03)_0%,transparent_50%),radial-gradient(ellipse_at_100%_100%,rgba(88,166,255,0.03)_0%,transparent_50%)] bg-bg-primary">
        {/* Mobile header */}
        <div className="sticky top-0 z-30 flex items-center gap-4 px-4 py-3 bg-bg-secondary/95 backdrop-blur border-b border-border-primary lg:hidden">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-bg-tertiary border border-border-primary text-text-secondary hover:text-text-primary hover:border-border-primary transition-colors"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" className="text-accent" />
              <path d="M7 12h10M7 8h6M7 16h8" stroke="currentColor" className="text-text-inverse" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="font-display text-lg font-semibold text-text-primary">Contractly</span>
          </div>
        </div>
        
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
