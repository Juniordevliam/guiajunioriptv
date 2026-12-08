import { createFileRoute, Outlet } from '@tanstack/react-router';
import { AccessGate } from '@/features/auth/access-gate';
import { AppShell } from '@/components/app-shell';

export const Route = createFileRoute('/_private')({
  component: () => <AccessGate><AppShell><Outlet /></AppShell></AccessGate>,
});
