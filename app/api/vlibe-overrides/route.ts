import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function GET() {
  try {
    const overridesPath = path.join(process.cwd(), 'lib', 'vlibe-edit-text-overrides.json');
    const data = await fs.readFile(overridesPath, 'utf8');
    return NextResponse.json(JSON.parse(data));
  } catch {
    // File doesn't exist or other error - return empty object
    return NextResponse.json({});
  }
}

export const dynamic = 'force-dynamic';
