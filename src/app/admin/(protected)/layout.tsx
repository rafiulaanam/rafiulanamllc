import { requireAdmin } from '@/lib/db';
import { SignOutButton } from '@clerk/nextjs';
import { Providers } from '@dropx/components/providers';
import { Header } from '@dropx/components/layout/header';
import { Sidebar } from '@dropx/components/layout/sidebar';
import { Footer } from '@dropx/components/layout/footer';
import { Button } from '@dropx/components/ui/button';
import { companyMonogram } from '@/lib/media';
import { AdminContentFrame } from '@/components/admin/admin-content-frame';

const adminBrand = {
  name:'RAFIUL ANAM LLC',
  image:companyMonogram,
  profile:{name:'Rafiul Anam', href:'/ceo'},
};

export default async function ProtectedLayout({children}: {children: React.ReactNode}) {
  const {user} = await requireAdmin();
  const signOut = <SignOutButton redirectUrl="/admin/login"><Button className="w-full" variant="outline">Sign out</Button></SignOutButton>;
  return <Providers>
    <div className="flex h-dvh overflow-hidden">
      <Sidebar brand={adminBrand} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header account={{name:user.displayName ?? 'Administrator',signOut}} />
        <main id="main" tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto p-4 lg:p-6">
          <AdminContentFrame>{children}</AdminContentFrame>
          <Footer brand={adminBrand} />
        </main>
      </div>
    </div>
  </Providers>;
}
