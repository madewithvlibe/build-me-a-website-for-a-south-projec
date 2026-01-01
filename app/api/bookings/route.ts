import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/vlibe-db';

export async function POST(request: NextRequest) {
  try {
    const db = getDatabase();
    const body = await request.json();
    const { name, email, phone, lodge, checkIn, checkOut, guests, specialRequests } = body;

    if (!name || !email || !phone || !lodge || !checkIn || !checkOut || !guests) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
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

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      return NextResponse.json(
        { error: 'Check-in date cannot be in the past' },
        { status: 400 }
      );
    }

    if (checkOutDate <= checkInDate) {
      return NextResponse.json(
        { error: 'Check-out date must be after check-in date' },
        { status: 400 }
      );
    }

    // Insert booking inquiry
    const booking = await db.insert('bookings', {
      name,
      email,
      phone,
      lodge,
      checkIn,
      checkOut,
      guests: parseInt(guests),
      specialRequests: specialRequests || '',
      status: 'pending',
      createdAt: Date.now(),
    });

    return NextResponse.json({
      success: true,
      message: 'Booking inquiry submitted successfully. We will contact you within 24 hours.',
      data: booking
    });
  } catch (error) {
    console.error('Failed to save booking:', error);
    return NextResponse.json(
      { error: 'Failed to submit booking inquiry. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = getDatabase();
    const bookings = await db.query('bookings', {
      orderBy: 'createdAt',
      orderDirection: 'desc',
    });
    return NextResponse.json({ success: true, data: bookings });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}
