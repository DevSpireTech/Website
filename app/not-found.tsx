import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-6">
        <FileQuestion className="h-10 w-10" />
      </div>
      <span className="text-xs font-mono font-semibold uppercase tracking-widest text-primary mb-2">
        404 — Page Not Found
      </span>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Page does not exist
      </h1>
      <p className="mt-3 text-base text-muted-foreground max-w-md">
        The page you are looking for might have been moved or removed.
      </p>
      <div className="mt-8">
        <Button asChild size="lg" className="gap-2">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
