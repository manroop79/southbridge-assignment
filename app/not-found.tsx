import Link from 'next/link';
import { Home, FileQuestion } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-screen bg-slate-950">
      <div className="text-center space-y-6">
        <FileQuestion className="w-24 h-24 mx-auto text-slate-700" />
        <div>
          <h1 className="text-6xl font-bold text-white mb-2">404</h1>
          <h2 className="text-2xl font-semibold text-slate-300 mb-2">
            Page Not Found
          </h2>
          <p className="text-slate-400">
            The page you're looking for doesn't exist.
          </p>
        </div>
        <Link href="/">
          <Button className="gap-2">
            <Home className="w-4 h-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

