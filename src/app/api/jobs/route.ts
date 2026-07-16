import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || '';

    let query = 'SELECT * FROM jobs';
    const conditions: string[] = [];
    const params: string[] = [];

    if (search) {
      conditions.push('(title LIKE ? OR company LIKE ? OR location LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC';

    const stmt = db.prepare(query);
    const jobs = stmt.all(...params);

    return NextResponse.json(jobs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, company, location, type, salary, description, requirements, company_logo } = body;

    if (!title || !company || !location || !type || !salary || !description || !requirements) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const stmt = db.prepare(`
      INSERT INTO jobs (title, company, location, type, salary, description, requirements, company_logo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(title, company, location, type, salary, description, requirements, company_logo || null);

    return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
  }
}
