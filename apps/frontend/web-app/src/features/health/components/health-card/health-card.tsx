'use client';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  cn,
} from '@org/ui';
import { CheckCircle2, RefreshCw, XCircle } from '@org/ui/icons';
import { useHealth } from '../../hooks';

/** Dashboard card showing live liveness status from the NestJS API. */
export function HealthCard() {
  const { status, loading, error, reload } = useHealth();

  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardTitle>API health</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={reload}
            disabled={loading}
            aria-label="Refresh health"
          >
            <RefreshCw className={cn('size-4', loading && 'animate-spin')} />
          </Button>
        </div>
        <CardDescription>Live status from the NestJS API.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-sm text-text-secondary">Checking…</p>
        ) : error ? (
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2 text-sm font-medium text-danger">
              <XCircle className="size-4" /> Offline
            </span>
            <span className="text-xs text-text-secondary">{error}</span>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2 text-sm font-medium text-success">
              <CheckCircle2 className="size-4" /> Online
            </span>
            <span className="text-xs text-text-secondary">
              {status?.service}
            </span>
            <span className="text-xs text-text-secondary">
              Last checked{' '}
              {status ? new Date(status.timestamp).toLocaleTimeString() : '—'}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
