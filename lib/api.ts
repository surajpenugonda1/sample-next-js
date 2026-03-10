// ✅ Shared fetch helpers — use in Server Components or API routes

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

export async function fetchUsers() {
  const res = await fetch(`${BASE_URL}/api/users`, {
    cache: 'no-store', // always fresh
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function fetchPosts(limit = 10) {
  const res = await fetch(`${BASE_URL}/api/proxy/posts?_limit=${limit}`, {
    next: { revalidate: 60 }, // ISR — revalidate every 60s
  });
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}
