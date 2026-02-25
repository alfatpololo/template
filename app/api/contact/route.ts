import { NextResponse } from 'next/server';

/**
 * Terima submit form dari FormBlock.
 * Ubah sesuai kebutuhan: simpan ke Directus, kirim email, atau forward ke webhook.
 */
export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    let body: Record<string, string> = {};

    if (contentType.includes('application/x-www-form-urlencoded')) {
      const text = await request.text();
      body = Object.fromEntries(new URLSearchParams(text)) as Record<string, string>;
    } else if (contentType.includes('application/json')) {
      body = (await request.json()) as Record<string, string>;
    }

    // TODO: simpan ke Directus (items), atau POST ke webhook/email service
    // console.log('Form submission:', body);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
