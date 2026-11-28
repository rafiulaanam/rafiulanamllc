'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import Link from 'next/link';

export function AdminContentFrame({children}: {children: ReactNode}) {
  const pathname = usePathname();
  if (pathname.startsWith('/admin/template')) return children;

  return <div className="dropx-management">
    {pathname.startsWith('/admin/products/') && <nav aria-label="Breadcrumb" className="mb-3 text-sm text-muted-foreground">
      <Link href="/admin/products">Products</Link> / {pathname.endsWith('/new') ? 'Add product' : 'Edit product'}
    </nav>}
    {children}
  </div>;
}
