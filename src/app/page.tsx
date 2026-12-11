import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import Hero from "@/components/features/Hero";
import Growth from "@/components/features/Growth";
import Stats from "@/components/features/Stats";
import Services from "@/components/features/Services";
import Steps from "@/components/features/Steps";
import Payments from "@/components/features/Payments";
import Story from "@/components/features/Story";
import Advantages from "@/components/features/Advantages";
import Features from "@/components/features/Features";
import Benefits from "@/components/features/Benefits";
import Affiliate from "@/components/features/Affiliate";
import Reviews from "@/components/features/Reviews";
import Testimonials from "@/components/features/Testimonials";
import Countries from "@/components/features/Countries";
import Faq from "@/components/features/Faq";
import Blogs from "@/components/features/Blogs";
import PaymentStrip from "@/components/features/PaymentStrip";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Growth />
        <Stats />
        <Services />
        <Steps />
        <Payments />
        <Features />
        <Story />
        <Advantages />
        <Benefits />
        <Affiliate />
        <Reviews />
        <Features id="key-features" spaced={false} />
        <Testimonials />
        <Countries />
        <Faq />
        <Blogs />
        <PaymentStrip />
      </main>
      <Footer />
    </div>
  );
}
