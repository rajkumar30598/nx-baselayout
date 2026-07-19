import type { ReactNode } from 'react';
import { AppHeader } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { AppFooter } from '@/components/app-footer';
import { SidebarProvider } from '@/providers/sidebar-provider';

/**
 * Authenticated app shell. The `(app)` route group applies this chrome —
 * header + side navigation + footer — to every route inside it (currently
 * /dashboard) without adding a URL segment. Routes stay thin; they only render
 * their page content into `children`. `SidebarProvider` shares the mobile
 * drawer state between the header's hamburger and the sidebar.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">
            <div className="mx-auto max-w-5xl">{children}</div>
          </main>
        </div>
        <AppFooter />
      </div>
    </SidebarProvider>
  );
}
