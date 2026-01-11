import Link from 'next/link';
import Image from 'next/image';
import { draftMode } from 'next/headers';
import client, { getPreviewClient } from '@/lib/sanity/client';
import { homepageQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/client';
import { featuredSermonQuery } from '@/lib/sanity/queries';
import ButtonWithColors from '@/components/ButtonWithColors';
import { getSiteSettings } from '@/lib/site-settings';
import { extractHexColor } from '@/lib/color-utils';

export default async function Home() {
  // Check if we're in draft mode for visual editing
  const { isEnabled: isDraftMode } = await draftMode();
  const sanityClient = isDraftMode ? getPreviewClient() : client;
  
  // Fetch homepage content from Sanity
  let homepageData: any = null;
  let featuredSermon: any = null;
  const settings = await getSiteSettings();
  
  try {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy') {
      [homepageData, featuredSermon] = await Promise.all([
        sanityClient.fetch(homepageQuery),
        sanityClient.fetch(featuredSermonQuery),
      ]);
    }
  } catch (error) {
    console.error('Error fetching homepage content:', error);
  }

  // Fallback defaults
  const hero = homepageData?.hero || {
    heading: 'Grow in Faith,\nShare His Love',
    buttonText: 'Join Us This Sunday',
    buttonLink: '/contact',
    backgroundImage: null,
  };

  const serviceTimes = homepageData?.serviceTimes || {
    title: 'Service Times',
    description: 'Sundays at 9 AM & 11 AM',
    buttonText: 'Learn More',
    buttonLink: '/about',
  };

  const getConnected = homepageData?.getConnected || {
    title: 'Get Connected',
    description: 'Find a Group & Get Involved',
    buttonText: 'Learn More',
    buttonLink: '/ministries',
  };

  const liveStream = homepageData?.liveStream || {
    title: 'Grace Community Church Live',
    description: 'Join us live every Sunday at 9 AM & 11 AM',
    youtubeVideoId: 'dQw4w9WgXcQ',
    subtitle: 'Experience our services live on YouTube and stay connected in real-time.',
  };

  const planVisit = homepageData?.planVisit || {
    title: 'Plan a Visit',
    subtitle: 'What to Expect',
    image: null,
    buttonText: 'Learn More',
    buttonLink: '/about',
    buttonColors: null,
  };

  const latestSermonCard = featuredSermon || homepageData?.latestSermon || {
    title: 'Latest Sermon',
    sermonTitle: 'Walking in His Light',
    pastor: 'By Pastor John Carter',
    image: null,
    buttonText: 'Watch Now',
    buttonLink: '/sermons',
    buttonColors: null,
  };

  const upcomingEvents = homepageData?.upcomingEvents || {
    title: 'Upcoming Events',
    subtitle: 'Upcoming Events',
    image: null,
    buttonText: 'View All Events',
    buttonLink: '/events',
    buttonColors: null,
  };

  const welcomeMessage = homepageData?.welcomeMessage || {
    title: 'Welcome to Grace Community Church',
    content: 'We are a loving community of believers committed to following Jesus and sharing His love with the world. Join us as we grow in faith together, support one another, and make a difference in our community.',
  };

  // Get background image URL
  const bgImageUrl = hero.backgroundImage
    ? urlFor(hero.backgroundImage).width(1920).height(1080).url()
    : 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80';

  // Get YouTube embed URL
  const youtubeEmbedUrl = liveStream.youtubeVideoId
    ? `https://www.youtube.com/embed/${liveStream.youtubeVideoId}`
    : 'https://www.youtube.com/embed/dQw4w9WgXcQ';

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${bgImageUrl})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
        </div>

        {/* Cross Silhouette */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <svg
            className="h-64 w-16 text-black/30"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2v20M12 2L2 7l10 5 10-5-10-5z" />
          </svg>
        </div>

        {/* Person Silhouette */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <svg
            className="h-64 w-32 text-black/30"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 
            className="mb-6 font-serif text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl whitespace-pre-line"
            style={{ 
              color: extractHexColor(hero.textColors?.headingColor) || settings.colors.textPrimary 
            }}
          >
            {hero.heading}
          </h1>
          <ButtonWithColors
            href={hero.buttonLink || '/contact'}
            size="lg"
            className="shadow-lg"
            colorOverrides={hero.buttonColors}
            defaultColor={settings.colors.primaryButton}
            defaultHoverColor={settings.colors.primaryButtonHover}
            defaultTextColor="#ffffff"
          >
            {hero.buttonText || 'Join Us This Sunday'}
          </ButtonWithColors>
        </div>
      </section>

      {/* Informational Cards Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Service Times Card */}
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="mb-4 flex items-center justify-center">
                <svg
                  className="h-12 w-12 text-[#b8860b]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 
                className="mb-2 text-2xl font-semibold"
                style={{ color: extractHexColor(serviceTimes.textColors?.headingColor) || settings.colors.textPrimary }}
              >
                {serviceTimes.title}
              </h3>
              <p 
                className="mb-6"
                style={{ color: extractHexColor(serviceTimes.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
              >
                {serviceTimes.description}
              </p>
              <ButtonWithColors
                href={serviceTimes.buttonLink || '/about'}
                size="sm"
                colorOverrides={serviceTimes.buttonColors}
                defaultColor={settings.colors.primaryButton}
                defaultHoverColor={settings.colors.primaryButtonHover}
                defaultTextColor="#ffffff"
              >
                {serviceTimes.buttonText || 'Learn More'} &gt;
              </ButtonWithColors>
            </div>

            {/* Get Connected Card */}
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="mb-4 flex items-center justify-center">
                <svg
                  className="h-12 w-12 text-[#b8860b]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 
                className="mb-2 text-2xl font-semibold"
                style={{ color: extractHexColor(getConnected.textColors?.headingColor) || settings.colors.textPrimary }}
              >
                {getConnected.title}
              </h3>
              <p 
                className="mb-6"
                style={{ color: extractHexColor(getConnected.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
              >
                {getConnected.description}
              </p>
              <ButtonWithColors
                href={getConnected.buttonLink || '/ministries'}
                size="sm"
                colorOverrides={getConnected.buttonColors}
                defaultColor={settings.colors.primaryButton}
                defaultHoverColor={settings.colors.primaryButtonHover}
                defaultTextColor="#ffffff"
              >
                {getConnected.buttonText || 'Learn More'} &gt;
              </ButtonWithColors>
            </div>
          </div>
        </div>
      </section>

      {/* Live Stream Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 
              className="mb-2 text-4xl font-bold"
              style={{ color: extractHexColor(liveStream.textColors?.headingColor) || settings.colors.textPrimary }}
            >
              {liveStream.title}
            </h2>
            <p 
              className="flex items-center justify-center gap-2 text-lg"
              style={{ color: extractHexColor(liveStream.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
            >
              {liveStream.description}
              <svg
                className="h-5 w-5 text-red-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M10 16.5l6-4.5-6-4.5v9zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              </svg>
            </p>
          </div>

          {/* YouTube Video Embed */}
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={youtubeEmbedUrl}
                title={liveStream.title || 'Grace Community Church Live Stream'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube</span>
              </div>
              <Link
                href={`https://www.youtube.com/watch?v=${liveStream.youtubeVideoId || 'dQw4w9WgXcQ'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Watch on
              </Link>
            </div>
            <p 
              className="mt-4 text-center"
              style={{ color: extractHexColor(liveStream.textColors?.secondaryTextColor) || settings.colors.textSecondary }}
            >
              {liveStream.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Content Cards Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Plan a Visit Card */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                {planVisit.image ? (
                  <Image
                    src={urlFor(planVisit.image).width(800).height(450).url()}
                    alt={planVisit.title}
                    width={800}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="https://images.unsplash.com/photo-1519491050541-bf8b9e3f7d00?w=800&q=80"
                    alt="Church building"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h4 
                    className="text-xl font-semibold text-white"
                    style={{ color: extractHexColor(planVisit.textColors?.headingColor) || '#ffffff' }}
                  >
                    {planVisit.subtitle}
                  </h4>
                </div>
              </div>
              <div className="p-6">
                <h3 
                  className="mb-4 text-2xl font-semibold"
                  style={{ color: extractHexColor(planVisit.textColors?.headingColor) || settings.colors.textPrimary }}
                >
                  {planVisit.title}
                </h3>
                <ButtonWithColors
                  href={planVisit.buttonLink || '/about'}
                  size="sm"
                  colorOverrides={planVisit.buttonColors}
                  defaultColor={settings.colors.primaryButton}
                  defaultHoverColor={settings.colors.primaryButtonHover}
                  defaultTextColor="#ffffff"
                >
                  {planVisit.buttonText || 'Learn More'} &gt;
                </ButtonWithColors>
              </div>
            </div>

            {/* Latest Sermon Card */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                {latestSermonCard.image ? (
                  <Image
                    src={urlFor(latestSermonCard.image).width(800).height(450).url()}
                    alt={latestSermonCard.sermonTitle || latestSermonCard.title}
                    width={800}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                    alt="Bible with light"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h4 
                    className="mb-1 text-xl font-semibold text-white"
                    style={{ color: extractHexColor(latestSermonCard.textColors?.headingColor) || '#ffffff' }}
                  >
                    {latestSermonCard.sermonTitle || 'Walking in His Light'}
                  </h4>
                  <p 
                    className="text-sm text-white/90"
                    style={{ color: extractHexColor(latestSermonCard.textColors?.secondaryTextColor) || 'rgba(255, 255, 255, 0.9)' }}
                  >
                    {latestSermonCard.pastor || 'By Pastor John Carter'}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 
                  className="mb-4 text-2xl font-semibold"
                  style={{ color: extractHexColor(latestSermonCard.textColors?.headingColor) || settings.colors.textPrimary }}
                >
                  {latestSermonCard.title || 'Latest Sermon'}
                </h3>
                <ButtonWithColors
                  href={latestSermonCard.buttonLink || '/sermons'}
                  size="sm"
                  colorOverrides={latestSermonCard.buttonColors}
                  defaultColor={settings.colors.primaryButton}
                  defaultHoverColor={settings.colors.primaryButtonHover}
                  defaultTextColor="#ffffff"
                >
                  {latestSermonCard.buttonText || 'Watch Now'} &gt;
                </ButtonWithColors>
              </div>
            </div>

            {/* Upcoming Events Card */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                {upcomingEvents.image ? (
                  <Image
                    src={urlFor(upcomingEvents.image).width(800).height(450).url()}
                    alt={upcomingEvents.title}
                    width={800}
                    height={450}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80"
                    alt="People gathered"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h4 
                    className="text-xl font-semibold text-white"
                    style={{ color: extractHexColor(upcomingEvents.textColors?.headingColor) || '#ffffff' }}
                  >
                    {upcomingEvents.subtitle}
                  </h4>
                </div>
              </div>
              <div className="p-6">
                <h3 
                  className="mb-4 text-2xl font-semibold"
                  style={{ color: extractHexColor(upcomingEvents.textColors?.headingColor) || settings.colors.textPrimary }}
                >
                  {upcomingEvents.title}
                </h3>
                <ButtonWithColors
                  href={upcomingEvents.buttonLink || '/events'}
                  size="sm"
                  colorOverrides={upcomingEvents.buttonColors}
                  defaultColor={settings.colors.primaryButton}
                  defaultHoverColor={settings.colors.primaryButtonHover}
                  defaultTextColor="#ffffff"
                >
                  {upcomingEvents.buttonText || 'View All Events'} &gt;
                </ButtonWithColors>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="mb-6 text-4xl font-bold"
              style={{ color: extractHexColor(welcomeMessage.textColors?.headingColor) || settings.colors.textPrimary }}
            >
              {welcomeMessage.title}
            </h2>
            <p 
              className="text-lg leading-relaxed whitespace-pre-line"
              style={{ color: extractHexColor(welcomeMessage.textColors?.bodyColor) || settings.colors.textSecondary }}
            >
              {welcomeMessage.content}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
