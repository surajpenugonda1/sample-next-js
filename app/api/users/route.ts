import { NextRequest, NextResponse } from 'next/server';

// ✅ In-memory store (use a real DB like Postgres, MongoDB, Prisma in production)
const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
  { id: 3, name: 'Carol White', email: 'carol@example.com', role: 'user' },
  { id: 4, name: 'David Brown', email: 'david@example.com', role: 'editor' },
];

// GET /api/users — fetch all users
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role');

  const filtered = role
    ? users.filter((u) => u.role === role)
    : users;

  return NextResponse.json(
    { users: filtered, total: filtered.length },
    { status: 200 }
  );
}

// POST /api/users — create a new user
export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: 'name and email are required' },
      { status: 400 }
    );
  }

  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,
    role: body.role ?? 'user',
  };

  users.push(newUser);

  return NextResponse.json({ user: newUser }, { status: 201 });
}
