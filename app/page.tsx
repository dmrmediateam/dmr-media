import Hero from '@/components/Hero';
import ClientLogosSlider from '@/components/ClientLogosSlider';
import CaseStudies from '@/components/CaseStudies';
import TopWebsites from '@/components/TopWebsites';
import DMRWaySection from '@/components/DMRWaySection';
import VideoTestimonials from '@/components/VideoTestimonials';
import HomeDevelopments from '@/components/home/HomeDevelopments';
import HomeIntro from '@/components/home/HomeIntro';
import Testimonials from '@/components/Testimonials';
import HomeBlogSection from '@/components/HomeBlogSection';
import { getAllBlogPosts } from '@/data/blogPosts';
import '@/app/styles/homepage-luxury.css';
import '@/app/landing/google-general/google-general-landing.css';
import type { Metadata } from 'next';

/** Homepage only: ChatGPT (OpenAI) business profile verification. Title and description come from the root layout. */
export const metadata: Metadata = {
  other: {
    'business-profile-verification': 'rUNc8Uwlp6OKEuU_1GWrREZyYojAAKS2a1nfiRjLzPk',
  },
};

export default async function Home() {
  const blogPosts = await getAllBlogPosts();
  const validPosts = blogPosts.filter((post) => post.slug?.current);
  const featuredPosts = validPosts.slice(0, 3);

  return (
    <main className="dmr-home min-h-screen [--seo-section-y:theme(spacing.20)] md:[--seo-section-y:theme(spacing.28)]">
      <Hero />
      <ClientLogosSlider />
      <CaseStudies />
      <TopWebsites />
      <DMRWaySection />
      <VideoTestimonials />
      <HomeDevelopments />
      <HomeBlogSection posts={featuredPosts} layoutVariant="seo" />
      <HomeIntro />
      <Testimonials showStarRating />
    </main>
  );
}
