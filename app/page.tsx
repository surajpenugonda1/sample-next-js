// ✅ SERVER COMPONENT (default in App Router)
// Runs on the server — can access env vars, databases directly
// No "use client" = server component

import Link from 'next/link';
import Header from '../components/Header';

// This data fetch happens ON THE SERVER — never exposed to browser
async function getServerTime() {
  return new Date().toISOString();
}

export default async function HomePage() {
  const serverTime = await getServerTime(); // Server-side data fetch

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Next.js Starter Kit</h2>
          <p className="text-xl text-gray-500 mb-2">Frontend · Backend · Proxy — all in one project</p>
          <p className="text-sm text-green-600 font-mono bg-green-50 inline-block px-3 py-1 rounded-full">
            🖥 Server rendered at: {serverTime}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            emoji="🎨"
            title="Frontend Pages"
            description="React Server Components with SSR, SSG, and CSR. File-based routing — every file in /app is a route."
            href="/about"
            linkText="See About page →"
            color="blue"
          />
          <FeatureCard
            emoji="⚙️"
            title="API Routes (Backend)"
            description="Serverless API handlers in /app/api — query databases, handle auth, call third-party APIs."
            href="/api/hello"
            linkText="Call /api/hello →"
            color="purple"
          />
          <FeatureCard
            emoji="🔀"
            title="Proxy Rewrites"
            description="next.config.js rewrites proxy external APIs through your domain — no CORS, no exposed URLs."
            href="/api/proxy/posts/1"
            linkText="Try proxy →"
            color="green"
          />
        </div>

        {/* Project Structure */}
        <div className="bg-gray-900 rounded-2xl p-8 text-sm font-mono">
          <p className="text-gray-400 mb-4 font-sans text-base font-semibold">📁 Project Structure</p>
          <pre className="text-gray-300 leading-relaxed">{`nextjs-starter/
├── app/
│   ├── layout.tsx          ← Root layout (shared UI)
│   ├── page.tsx            ← Home page (SSR Server Component)
│   ├── about/
│   │   └── page.tsx        ← /about (Static page)
│   ├── dashboard/
│   │   └── page.tsx        ← /dashboard (Client Component)
│   └── api/
│       ├── hello/
│       │   └── route.ts    ← GET /api/hello
│       └── users/
│           └── route.ts    ← GET/POST /api/users
├── components/
│   └── UserCard.tsx        ← Reusable component
├── lib/
│   └── api.ts              ← Shared fetch utilities
└── next.config.js          ← Rewrites / proxy config`}</pre>
        </div>
      </div>
    </main>
  );
}

function FeatureCard({
  emoji, title, description, href, linkText, color
}: {
  emoji: string;
  title: string;
  description: string;
  href: string;
  linkText: string;
  color: 'blue' | 'purple' | 'green';
}) {
  const colors = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    green: 'bg-green-50 border-green-200 text-green-700',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="text-3xl mb-3">{emoji}</div>
      <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-4">{description}</p>
      <a
        href={href}
        target={href.startsWith('/api') ? '_blank' : undefined}
        className={`text-xs font-medium px-3 py-1.5 rounded-full border ${colors[color]}`}
      >
        {linkText}
      </a>
    </div>
  );
}
