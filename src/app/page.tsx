import { Cta, Features, Hero } from '../components/pages/landing';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Hero />
      <Features />
      <Cta />
    </div>
  );
}
