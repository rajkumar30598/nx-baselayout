import './global.css';
import type { ReactNode } from 'react';
import { themeNoFlashScript } from '@org/ui/theme';
import { APP_NAME, APP_DESCRIPTION } from '@org/types/constants';
import { ThemeProvider } from '@/providers/theme-provider';

export const metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the persisted theme before paint to avoid a flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeNoFlashScript() }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
