import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { ContactMessage } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const auth = requireAdmin(req);
    if ('error' in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const messages = await db.getContactMessages();
    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return NextResponse.json({ error: 'Failed to fetch contact messages' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Please provide name, email, and message.' }, { status: 400 });
    }

    const newMessage: ContactMessage = {
      id: `msg-${randomUUID()}`,
      name: String(name).trim().slice(0, 100),
      email: String(email).trim().slice(0, 254),
      subject: subject ? String(subject).trim().slice(0, 150) : 'General Inquiry',
      message: String(message).trim().slice(0, 4000),
      createdAt: new Date().toISOString()
    };

    const saved = await db.createContactMessage(newMessage);
    return NextResponse.json({ message: 'Message sent successfully! Our concierge will reply shortly.', contact: saved }, { status: 201 });
  } catch (error) {
    console.error('Error sending contact message:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
