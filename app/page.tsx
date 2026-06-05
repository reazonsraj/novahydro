import { Hero } from "@/components/Hero";
import { Flavours } from "@/components/Flavours";
import { Benefits } from "@/components/Benefits";
import { Ingredients } from "@/components/Ingredients";
import { Lifestyle } from "@/components/Lifestyle";
import { Testimonials } from "@/components/Testimonials";
import { Subscription } from "@/components/Subscription";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Flavours />
      <Benefits />
      <Ingredients />
      <Lifestyle />
      <Testimonials />
      <Subscription />
      <Faq />
      <Footer />
    </>
  );
}
