import Link from 'next/link';
import { ArrowUpRight, Inbox, Package, Rows3 } from 'lucide-react';
import { requireAdmin } from '@/lib/db';
import { dateLabel } from '@/lib/admin-data';
import { neonAdminOverview } from '@/lib/neon-admin-data';
import { Card, CardHeader, CardTitle } from '@dropx/components/ui/card';

export default async function AdminDashboard() {
  const {db} = await requireAdmin();
  const {published,inquiryCount,activity:recent} = await neonAdminOverview(db);
  const activity = recent.sort((a,b) => Date.parse(b.updated_at) - Date.parse(a.updated_at)).slice(0,8);
  const stats = [
    { label: 'Published products', href: '/admin/products', value: published, icon: Package },
    { label: 'Total inquiries', href: '/admin/inquiries', value: inquiryCount, icon: Inbox },
  ];

  return <>
    <header className="admin-overview-heading">
      <h1>Overview</h1>
      <p>Manage your corporate website and review recent updates.</p>
    </header>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {stats.map(({ label, href, value, icon: Icon }) => <Link key={href} href={href}>
        <Card className="flex items-start gap-4 p-5 hover:border-primary/60">
          <Icon className="h-9 w-9 rounded-lg bg-primary/10 p-2 text-primary" aria-hidden="true" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">{label}</p>
            <strong className="text-2xl tabular-nums text-card-foreground">{value}</strong>
          </div>
          <ArrowUpRight className="text-muted-foreground" size={18} aria-hidden="true" />
        </Card>
      </Link>)}
    </div>
    <Card className="mt-5" role="region" aria-labelledby="admin-activity-title">
      <CardHeader className="flex items-center gap-2 pb-4 text-card-foreground"><Rows3 size={19} aria-hidden="true" /><CardTitle id="admin-activity-title">Recent activity</CardTitle></CardHeader>
      {activity.length ? <div className="admin-table-scroll"><table className="admin-table">
        <thead><tr><th scope="col">Item</th><th scope="col">Type</th><th scope="col">Last updated</th></tr></thead>
        <tbody>{activity.map(item => <tr key={item.group + item.id}>
          <td><Link className="text-link" href={item.href}>{item.label}</Link></td>
          <td><span className="admin-tag">{item.group}</span></td>
          <td><time dateTime={item.updated_at}>{dateLabel(item.updated_at)}</time></td>
        </tr>)}</tbody>
      </table></div> : <p className="admin-workspace-empty">No recent activity.</p>}
    </Card>
  </>;
}

