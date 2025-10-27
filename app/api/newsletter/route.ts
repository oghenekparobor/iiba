import { NextRequest, NextResponse } from 'next/server';
import { newsletterSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = newsletterSchema.parse(body);
    
    // TODO: In production, add to newsletter service
    console.log('Newsletter signup:', validatedData);
    
    // Here you would typically:
    // 1. Add to email marketing service (Mailchimp, ConvertKit, etc.)
    // 2. Send welcome email
    
    return NextResponse.json(
      { success: true, message: 'Successfully subscribed to newsletter!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Newsletter error:', error);
    
    return NextResponse.json(
      { success: false, message: 'Failed to subscribe. Please try again.' },
      { status: 400 }
    );
  }
}

