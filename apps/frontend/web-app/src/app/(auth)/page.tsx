'use client';

import { type FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '@org/ui';
import { Boxes, LogIn } from '@org/ui/icons';
import { APP_NAME } from '@org/types/constants';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { setAuthToken } from '@/utils/auth';

/**
 * Login page — the app's initial route (`/`). Dummy auth: submitting sends the
 * user into the app shell at `/dashboard`. Wire real auth into `onSubmit` later.
 */
export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    // Dummy auth: persist a token so the middleware lets us into the app.
    setAuthToken('demo-token');
    router.push('/dashboard');
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <div className="absolute right-6 top-6">
        <ThemeSwitcher />
      </div>

      <h1 className="mb-8 flex items-center gap-2 text-xl font-semibold tracking-tight">
        <Boxes className="size-7 text-primary" />
        Welcome to {APP_NAME}
      </h1>

      <Card variant="elevated" className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>
            Sign in to continue to your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-3" onSubmit={onSubmit}>
            <Input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              defaultValue="admin@example.com"
              required
            />
            <Input
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              defaultValue="password"
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
              <LogIn />
            </Button>
          </form>
        </CardContent>
      </Card>

      <p className="mt-6 text-xs text-text-secondary">
        Demo login — any credentials work.
      </p>
    </main>
  );
}
