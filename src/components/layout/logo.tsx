import React from 'react';
import Link from 'next/link';
import { Recycle } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Recycle className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold font-headline text-primary-foreground hidden group-data-[state=collapsed]:hidden">ReCircle</h1>
    </Link>
  );
}
