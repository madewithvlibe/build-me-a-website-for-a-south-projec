import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/vlibe-db';

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase();
    const body = await request.json();
    const { name, email, phone, message, inquiry_type } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    // Insert contact submission
    const contact = await db.insert('contacts', {
      name,
      email,
      phone: phone || '',
      message,
      inquiry_type: inquiry_type || 'general',
      status: 'new',
      createdAt: Date.now(),
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you for contacting us. We will respond within 24 hours.',
      data: contact
    });
  } catch (error) {
    console.error('Failed to save contact:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact form. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = getDatabase();
    const contacts = await db.query('contacts', {
      orderBy: 'createdAt',
      orderDirection: 'desc',
    });
    return NextResponse.json({ success: true, data: contacts });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}
