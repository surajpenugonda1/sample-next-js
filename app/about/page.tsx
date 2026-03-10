// ✅ STATIC PAGE (SSG)
// This page is pre-rendered at BUILD TIME
// No dynamic data = fastest possible delivery via CDN

import Link from 'next/link';
import Counter from '../../components/Counter';
import TodoList from '../../components/TodoList';
import Modal from '../../components/Modal';
import Button from '../../components/Button';

// Static metadata
export const metadata = {
  title: 'About | Next.js Starter',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gray-900">⚡ Next.js Starter</Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
            <Link href="/about" className="text-blue-600 font-medium">About</Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="inline-block bg-amber-100 text-amber-700 text-xs font-mono px-3 py-1 rounded-full mb-6">
          📦 SSG — Built at compile time, served from CDN
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">Rendering Strategies</h1>

        <div className="space-y-6">
          <RenderCard
            badge="SSG"
            badgeColor="amber"
            title="Static Site Generation"
            description="Page HTML is generated at build time. Fastest delivery — served directly from CDN edge. Best for: marketing pages, blogs, documentation."
            code={`// No async = static by default
export default function Page() {
  return <div>Built at deploy time</div>
}`}
          />

          <RenderCard
            badge="SSR"
            badgeColor="blue"
            title="Server-Side Rendering"
            description="HTML generated on every request. Great for personalized or frequently-changing data. Best for: dashboards, user-specific pages."
            code={`// async = SSR (fetches on every request)
export default async function Page() {
  const data = await fetch('...', { cache: 'no-store' })
  return <div>{data}</div>
}`}
          />

          <RenderCard
            badge="ISR"
            badgeColor="purple"
            title="Incremental Static Regeneration"
            description="Static pages that revalidate in the background after a set interval. Best of both worlds: speed of static + freshness of SSR."
            code={`// Revalidate every 60 seconds
const data = await fetch('...', {
  next: { revalidate: 60 }
})`}
          />

          <RenderCard
            badge="CSR"
            badgeColor="green"
            title="Client-Side Rendering"
            description='Add "use client" to make it a Client Component. Runs in the browser — can use hooks, event listeners, browser APIs.'
            code={`'use client'
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c+1)}>{count}</button>
}`}
          />
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Client Components in Action</h2>
          <p className="text-gray-600 mb-8">
            Below are examples of client components that use React hooks and browser interactivity.
            These components are marked with "use client" and run in the browser.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <Counter />
            <TodoList />
          </div>

          <div className="mt-8 flex justify-center">
            <Modal
              trigger={
                <Button variant="primary" size="lg">
                  Open Modal
                </Button>
              }
            >
              <p className="text-gray-700 mb-4">
                This is a modal dialog that demonstrates client-side interactivity.
                You can close it by clicking the × button or the Close button below.
              </p>
              <p className="text-sm text-gray-500">
                Modals are perfect for confirmations, forms, or additional information.
              </p>
            </Modal>
          </div>
        </div>
      </div>
    </main>
  );
}

function RenderCard({ badge, badgeColor, title, description, code }: {
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  code: string;
}) {
  const colors: Record<string, string> = {
    amber: 'bg-amber-100 text-amber-700',
    blue: 'bg-blue-100 text-blue-700',
    purple: 'bg-purple-100 text-purple-700',
    green: 'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-3">
        <span className={`text-xs font-bold px-2 py-1 rounded font-mono ${colors[badgeColor]}`}>{badge}</span>
        <h2 className="font-bold text-gray-900">{title}</h2>
      </div>
      <p className="text-gray-500 text-sm mb-4">{description}</p>
      <pre className="bg-gray-900 text-green-400 text-xs rounded-lg p-4 overflow-x-auto font-mono leading-relaxed">{code}</pre>
    </div>
  );
}
