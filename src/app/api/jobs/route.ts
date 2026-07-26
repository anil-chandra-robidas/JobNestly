import { NextResponse } from 'next/server';
import sql, { ensureTable } from '@/lib/db';
import { seedDatabase } from '@/lib/seed';

let initialized = false;

async function init() {
  if (!initialized) {
    await seedDatabase();
    initialized = true;
  }
}

export async function GET(request: Request) {
  try {
    await init();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || '';

    let result;

    if (search && type) {
      result = await sql`
        SELECT * FROM jobs
        WHERE (title ILIKE ${'%' + search + '%'} OR company ILIKE ${'%' + search + '%'} OR location ILIKE ${'%' + search + '%'})
        AND type = ${type}
        ORDER BY created_at DESC
      `;
    } else if (search) {
      result = await sql`
        SELECT * FROM jobs
        WHERE title ILIKE ${'%' + search + '%'} OR company ILIKE ${'%' + search + '%'} OR location ILIKE ${'%' + search + '%'}
        ORDER BY created_at DESC
      `;
    } else if (type) {
      result = await sql`
        SELECT * FROM jobs
        WHERE type = ${type}
        ORDER BY created_at DESC
      `;
    } else {
      result = await sql`SELECT * FROM jobs ORDER BY created_at DESC`;
    }

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('GET /api/jobs error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await init();
    const body = await request.json();
    const { title, company, location, type, salary, description, requirements, company_logo } = body;

    if (!title || !company || !location || !type || !salary || !description || !requirements) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO jobs (title, company, location, type, salary, description, requirements, company_logo)
      VALUES (${title}, ${company}, ${location}, ${type}, ${salary}, ${description}, ${requirements}, ${company_logo || null})
      RETURNING id
    `;

    return NextResponse.json({ id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    console.error('POST /api/jobs error:', error);
    return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
  }
}
