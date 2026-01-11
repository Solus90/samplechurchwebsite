import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const slug = searchParams.get('slug') || '/';

  // Check the secret token - Presentation tool will pass the secret automatically
  // But we can add an additional check if SANITY_PREVIEW_SECRET is set
  if (process.env.SANITY_PREVIEW_SECRET && secret !== process.env.SANITY_PREVIEW_SECRET) {
    return new Response('Invalid token', { status: 401 });
  }

  // Enable draft mode
  (await draftMode()).enable();

  // Redirect to the path with draft mode enabled
  redirect(slug);
}
