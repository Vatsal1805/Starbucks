import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProductIntro from "@/components/ProductIntro";
import Collection from "@/components/Collection";
import ScentStory from "@/components/ScentStory";
import Ingredients from "@/components/Ingredients";
import ValueProps from "@/components/ValueProps";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ProductIntro />
        <Collection />
        <ScentStory />
        <Ingredients />
        <ValueProps />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
