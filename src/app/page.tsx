import Hero from '@/components/Hero/Hero';
import Features from '@/components/Features/Features';
import Services from '@/components/Services/Services';
import GoogleReviews from '@/components/GoogleReviews/GoogleReviews';
import CTAFinal from '@/components/CTAFinal/CTAFinal';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Services />
      <CTAFinal />
      <GoogleReviews />
    </main>
  );
}
