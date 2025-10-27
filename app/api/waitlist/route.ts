import { NextRequest, NextResponse } from 'next/server';
import { waitlistSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = waitlistSchema.parse(body);
    
    // TODO: In production, save to database or email service
    // For now, just log and return success
    console.log('Waitlist signup:', validatedData);
    
    // Here you would typically:
    // 1. Save to database (Supabase, MongoDB, etc.)
    // 2. Send to email service (Mailchimp, ConvertKit, etc.)
    // 3. Send confirmation email
    
    return NextResponse.json(
      { success: true, message: 'Successfully joined the waitlist!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Waitlist error:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to join waitlist. Please try again.' },
      { status: 400 }
    );
  }
}

