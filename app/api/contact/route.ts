import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = contactSchema.parse(body);
    
    // TODO: In production, save to database or send email
    console.log('Contact form submission:', validatedData);
    
    // Here you would typically:
    // 1. Save to database
    // 2. Send notification email to team
    // 3. Send auto-reply to user
    
    return NextResponse.json(
      { success: true, message: 'Message sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact error:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to send message. Please try again.' },
      { status: 400 }
    );
  }
}

