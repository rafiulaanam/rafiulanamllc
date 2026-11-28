import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/db';
import { templatePages } from './pages';

type Props = {params: Promise<{path: string[]}>};

async function findExample(params: Props['params']) {
  const {path} = await params;
  const route = path.join('/');
  if (!Object.hasOwn(templatePages, route)) notFound();
  return {route, load:templatePages[route]};
}

export async function generateMetadata({params}: Props) {
  const {load} = await findExample(params);
  const {metadata} = await load();
  return {title: metadata?.title ?? 'Template Library', robots: {index: false, follow: false}};
}

export default async function ExamplePage({params}: Props) {
  const [{route, load}] = await Promise.all([findExample(params), requireAdmin()]);
  const {default: Example} = await load();
  return <>
    <p className="mb-5 rounded-lg border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
      {route.startsWith('auth/') ? 'Template preview. Use the website administrator sign-in for real access.' :
        'Template preview. Example data is separate from your website records.'}
    </p>
    <Example />
  </>;
}
