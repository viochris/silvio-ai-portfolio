import { NextResponse } from 'next/server';

const DOI_URL = 'https://doi.org/10.29100/jipi.v11i4.11616';
const FALLBACK_URL =
  'https://jurnal.stkippgritulungagung.ac.id/index.php/jipi/article/view/11616/4246';

export const dynamic = 'force-dynamic';

export async function GET() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch(DOI_URL, {
      method: 'GET',
      redirect: 'manual',
      signal: controller.signal,
      headers: {
        'User-Agent': 'SilvioPortfolioDOIChecker/1.0',
      },
      cache: 'no-store',
    });

    const location = res.headers.get('location') || '';
    if (
      res.status >= 300 &&
      res.status < 400 &&
      location &&
      !location.toLowerCase().includes('notfound')
    ) {
      return NextResponse.redirect(DOI_URL, { status: 307 });
    }

    if (res.ok) {
      const text = await res.text();
      const lower = text.toLowerCase();
      if (
        !lower.includes('doi not found') &&
        !lower.includes('handle not found') &&
        !lower.includes('cannot be found in the doi system')
      ) {
        return NextResponse.redirect(DOI_URL, { status: 307 });
      }
    }
  } catch {
    // Fall back to direct OJS journal viewer on network error or timeout
  } finally {
    clearTimeout(timeoutId);
  }

  return NextResponse.redirect(FALLBACK_URL, { status: 307 });
}
