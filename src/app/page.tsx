"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="OmniQuery"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="The Last Answer You'll Ever Need"
      description="OmniQuery harnesses superior intelligence to solve any question. Faster, smarter, and absolutely free."
      buttons={[
        {
          text: "Start Querying",
          href: "#",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/a-futuristic-neural-network-visualizatio-1774787516482-cacd62dc.png"
      imageAlt="AI Neural Network visualization"
      showBlur={true}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Zero Latency",
          author: "Tech Specs",
          description: "Answers delivered in milliseconds, not seconds.",
          tags: [
            "Speed",
            "Optimized",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/fast-data-processing-icon-glowing-blue-c-1774787519360-a79d9ff2.png",
        },
        {
          id: "f2",
          title: "Deep Insight",
          author: "Research",
          description: "Verified data synthesis from every corner of the web.",
          tags: [
            "Accuracy",
            "Verified",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/a-magnifying-glass-searching-digital-fil-1774787516210-58cb93b8.png",
        },
        {
          id: "f3",
          title: "Always Free",
          author: "Open Access",
          description: "Unlimited questions, no paywalls, forever free.",
          tags: [
            "Free",
            "Universal",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/cloud-computing-symbol-with-sparkling-li-1774787519388-3d95612b.png",
        },
      ]}
      title="Unrivaled Precision"
      description="Built on our proprietary Omni-Model, outperforming all existing AI systems in speed and accuracy."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          tag: "Standard",
          price: "$0",
          period: "/ forever",
          description: "Full access to our Omni-Model.",
          button: {
            text: "Get Started",
          },
          featuresTitle: "Included Features",
          features: [
            "Unlimited queries",
            "Fastest model access",
            "No login required",
            "Global coverage",
          ],
        },
      ]}
      title="Pure Access"
      description="Intelligence should not have a price tag. OmniQuery is 100% free."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="OmniQuery is the only tool I use now. It simply gives better, faster, and more accurate answers than any other AI I've tested."
      rating={5}
      author="Marcus V., Lead Data Scientist"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/close-up-portrait-of-a-professional-user-1774787516031-679ab0c3.png",
          alt: "User 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/close-up-portrait-of-an-diverse-female-e-1774787516137-33deeae7.png",
          alt: "User 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/portrait-of-a-tech-lead-modern-aesthetic-1774787516448-03e3f874.png",
          alt: "User 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/close-up-portrait-of-a-young-startup-fou-1774787516196-f8fa4aee.png",
          alt: "User 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BcThOkNEU543LHBoEs02x7Vv0k/close-up-portrait-of-a-professional-user-1774787516031-679ab0c3.png",
          alt: "User 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Why is it free?",
          content: "We believe knowledge and high-tier intelligence should be a public utility.",
        },
        {
          id: "q2",
          title: "How is it better?",
          content: "Our proprietary architecture reduces hallucinations and increases factual accuracy by 40% over standard models.",
        },
        {
          id: "q3",
          title: "Are my queries private?",
          content: "Yes, we don't store individual user data. Your privacy is paramount.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common questions about our model and mission."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="OmniQuery"
      copyrightText="© 2025 | OmniQuery Intelligence"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
