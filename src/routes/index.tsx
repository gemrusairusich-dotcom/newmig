import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig, motion } from "framer-motion";
import {
  CustomCursor,
  IntroCurtain,
  ScrollProgress,
  SectionTransition,
} from "@/components/site/effects";
import { About } from "@/components/site/sections/About";
import { CaseStudies } from "@/components/site/sections/CaseStudies";
import { Contact } from "@/components/site/sections/Contact";
import { Faq } from "@/components/site/sections/Faq";
import { Footer } from "@/components/site/sections/Footer";
import { Hero } from "@/components/site/sections/Hero";
import { Intelligence } from "@/components/site/sections/Intelligence";
import { Navbar } from "@/components/site/sections/Navbar";
import { Pricing } from "@/components/site/sections/Pricing";
import { Services } from "@/components/site/sections/Services";
import { Stats } from "@/components/site/sections/Stats";
import { Testimonials } from "@/components/site/sections/Testimonials";
import { WhyUs } from "@/components/site/sections/WhyUs";
import { Workflow } from "@/components/site/sections/Workflow";

const title = "D4S — AI-Powered SEO & Digital Marketing Agency";
const description =
  "D4S combines predictive search models with senior strategists to grow rankings, traffic and revenue across Google and AI answers.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    // reducedMotion="user" turns off movement for visitors who ask their device for less motion.
    <MotionConfig reducedMotion="user">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-80 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <IntroCurtain />
      <SectionTransition />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <Hero />
        <Stats />
        <Services />
        <Intelligence />
        <About />
        <CaseStudies />
        <WhyUs />
        <Workflow />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </motion.main>
      <Footer />
    </MotionConfig>
  );
}
