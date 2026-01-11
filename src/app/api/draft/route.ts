import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug') || '/';

  // The Presentation tool will automatically pass a secret
  // If SANITY_PREVIEW_SECRET is set, validate it; otherwise allow the request
  if (process.env.SANITY_PREVIEW_SECRET && secret !== process.env.SANITY_PREVIEW_SECRET) {
    return new Response('Invalid token', { status: 401 });
  }

  // Enable draft mode - this allows viewing draft content
  (await draftMode()).enable();

  // Redirect to the path with draft mode enabled
  redirect(slug);
}
