import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BlockMoment from "@/components/BlockMoment";
import Dishes from "@/components/Dishes";
import SaltPicker from "@/components/SaltPicker";
import WaysToEat from "@/components/WaysToEat";
import WhyPremium from "@/components/WhyPremium";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";

/**
 * Home page — composition only. Every section is its own component
 * (see components/) and every word comes from src/data/content.ts.
 * Page order: Hero → Marquee → BlockMoment → Dishes → SaltPicker →
 * WaysToEat → WhyPremium → OrderCTA → Footer.
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />
      <Hero />
      <Marquee />
      <BlockMoment />
      <Dishes />
      <SaltPicker />
      <WaysToEat />
      <WhyPremium />
      <OrderCTA />
      <Footer />
    </main>
  );
}
