import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Building2 className="mr-2 h-6 w-6 text-primary" />
            <h1 className="text-lg font-bold">Placer.ai Insights Dashboard</h1>
          </Link>
        </div>
        <div className="fixed top-3.5 right-4 z-50">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
