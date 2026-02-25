import { NextResponse } from 'next/server';

/**
 * GET /api/directus-ping — cek koneksi ke Directus.
 * Buka di browser untuk lihat error persis (network, 401, 403, dll).
 */
export async function GET() {
  const url = (process.env.NEXT_PUBLIC_DIRECTUS_URL ?? '').trim();
  const token = (process.env.NEXT_PUBLIC_DIRECTUS_TOKEN ?? '').trim();

  if (!url) {
    return NextResponse.json(
      { ok: false, error: 'NEXT_PUBLIC_DIRECTUS_URL tidak di-set di .env.local' },
      { status: 500 }
    );
  }

  const base = url.replace(/\/$/, '');
  // Ping endpoint yang pasti ada: server info atau items collection minimal
  const pingUrl = `${base}/server/ping`;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(pingUrl, {
      method: 'GET',
      headers,
      cache: 'no-store',
    });

    if (res.ok) {
      const data = res.status !== 204 ? await res.json().catch(() => ({})) : {};
      return NextResponse.json({
        ok: true,
        message: 'Directus bisa diakses',
        url: base,
        tokenSet: !!token,
        status: res.status,
        ...data,
      });
    }

    const text = await res.text();
    let body: unknown = text;
    try {
      body = JSON.parse(text);
    } catch {
      // keep text
    }

    return NextResponse.json(
      {
        ok: false,
        error: `Directus mengembalikan ${res.status}`,
        status: res.status,
        url: pingUrl,
        tokenSet: !!token,
        body,
      },
      { status: 502 }
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      {
        ok: false,
        error: 'Gagal konek ke Directus',
        detail: message,
        url: pingUrl,
        tokenSet: !!token,
        tip: 'Cek: (1) Directus jalan di 192.168.0.25:8055, (2) laptop satu jaringan dengan server, (3) token benar di .env.local',
      },
      { status: 502 }
    );
  }
}
