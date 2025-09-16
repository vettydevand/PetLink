import Link from 'next/link';
import { PawPrint } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline text-foreground", className)}>
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <PawPrint className="w-5 h-5" />
      </div>
      <span>PetLink</span>
    </Link>
  );
}
