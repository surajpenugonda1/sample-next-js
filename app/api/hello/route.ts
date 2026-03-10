import { NextResponse } from 'next/server';

// ✅ API ROUTE — runs as a Serverless Function on Vercel
// GET /api/hello
export async function GET() {
  return NextResponse.json({
    message: 'Hello from Next.js API!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    note: 'This runs as a Serverless Function on Vercel',
  });
}
