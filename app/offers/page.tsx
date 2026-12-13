import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import OffersHero from "@/components/OffersHero";
import Referral from "@/components/Referral";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";
import { offersPage } from "@/src/data/content";

export const metadata: Metadata = {
  title: offersPage.metaTitle,
  description: offersPage.metaDescription,
};

/**
 * Offers page (/offers) — composition only. The running offer is the
 * referral program: OffersHero introduces it, Referral explains the
 * three steps, OrderCTA closes with the inbox buttons.
 */
export default function Offers() {
  return (
    <main className="min-h-screen bg-cream font-sans text-ink">
      <Navbar />
      <OffersHero />
      <Referral />
      <OrderCTA />
      <Footer />
    </main>
  );
}
