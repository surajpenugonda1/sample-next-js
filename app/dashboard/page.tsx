'use client';
// ✅ CLIENT COMPONENT
// "use client" makes this run in the browser
// Can use: useState, useEffect, onClick, browser APIs

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Post = { id: number; title: string; body: string };
type User = { id: number; name: string; email: string };

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'users'>('posts');

  useEffect(() => {
    async function fetchData() {
      try {
        // ✅ Calls our proxy route — browser never sees jsonplaceholder.typicode.com
        const [postsRes, usersRes] = await Promise.all([
          fetch('/api/proxy/posts?_limit=6'),   // proxied via next.config.js rewrites
          fetch('/api/users'),                   // our own API route
        ]);
        const postsData = await postsRes.json();
        const usersData = await usersRes.json();
        setPosts(postsData);
        setUsers(usersData.users);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gray-900">⚡ Next.js Starter</Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900">About</Link>
            <Link href="/dashboard" className="text-blue-600 font-medium">Dashboard</Link>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-block bg-green-100 text-green-700 text-xs font-mono px-3 py-1 rounded-full mb-2">
              🌐 CSR — Client Component with useEffect
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Data from /api/users (API route) + /api/proxy/posts (rewrite proxy)</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('posts')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'posts'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Posts (via Proxy)
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Users (API Route)
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-3 w-3/4" />
                <div className="h-3 bg-gray-100 rounded mb-2" />
                <div className="h-3 bg-gray-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : activeTab === 'posts' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono bg-blue-50 text-blue-600 px-2 py-0.5 rounded">#{post.id}</span>
                  <span className="text-xs text-gray-400">/api/proxy/posts</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-2 capitalize">{post.title}</h3>
                <p className="text-gray-400 text-xs line-clamp-2">{post.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((user) => (
              <div key={user.id} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{user.name}</p>
                  <p className="text-gray-400 text-xs">{user.email}</p>
                </div>
                <span className="ml-auto text-xs font-mono bg-purple-50 text-purple-600 px-2 py-0.5 rounded">/api/users</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
