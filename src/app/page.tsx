"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { HelpCircle, Palette, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="noiseDiagonalGradient"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "AI Match",
          id: "#ai-analysis",
        },
        {
          name: "Collections",
          id: "#collections",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "Story",
          id: "#product-story",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/modern-music-3d-logo-heart-clef-symbol_460848-11267.jpg"
      brandName="CLINZA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="CLINZA"
      description="Designed Around Your Tone. AI-selected linen shades crafted for your skin tone and style."
      buttons={[
        {
          text: "Try AI Match",
          href: "#ai-analysis",
        },
        {
          text: "Add to Cart",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/still-life-sustainability-concept-arrangement_23-2148996994.jpg?_wi=1"
      imageAlt="Luxury AI-selected linen shirt"
      showDimOverlay={true}
    />
  </div>

  <div id="ai-analysis" data-section="ai-analysis">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Upload Your Photo",
          description: "Securely upload an image for a precise AI skin tone and style analysis.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-character-emerging-from-smartphone_23-2151336675.jpg",
              imageAlt: "AI Photo Upload Interface",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/people-posing-with-color-swatches_23-2150038305.jpg",
              imageAlt: "AI Recommended Color Palette",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-seaside_23-2149137188.jpg",
              imageAlt: "AI Product Combination Suggestion",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-music-3d-logo-heart-clef-symbol_460848-11267.jpg",
          imageAlt: "ai fashion app upload interface",
        },
        {
          title: "Personalized Palette",
          description: "Receive a custom color palette with suitable linen shades, designed just for you. Confidence Score: 98%.",
          bentoComponent: "icon-info-cards",
          items: [
            {
              icon: Palette,
              label: "Skin Tone",
              value: "Warm Sand",
            },
            {
              icon: Sparkles,
              label: "Undertone",
              value: "Golden",
            },
            {
              icon: Shirt,
              label: "Style Match",
              value: "Minimal Luxe",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-sustainability-concept-arrangement_23-2148996994.jpg?_wi=2",
          imageAlt: "ai fashion app upload interface",
        },
        {
          title: "Outfit Recommendations",
          description: "Discover best product combinations and recommended sizes for a perfectly harmonious appearance.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-albino-woman_23-2150283439.jpg",
              imageAlt: "AI Recommended Linen Shirt",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-woman-posing-with-transparent-fabric_23-2148239957.jpg",
              imageAlt: "AI Recommended Linen Pants",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/line-green-thread-reels_23-2148212662.jpg?_wi=1",
          imageAlt: "ai fashion app upload interface",
        },
      ]}
      title="Know The Best Colour For You"
      description="Upload your image and let CLINZA's AI unveil your perfect linen palette, tailored to your unique skin tone and style. Our advanced algorithms analyze your undertone, appearance, and style compatibility."
      tag="AI-Powered Analysis"
      tagIcon={Star}
    />
  </div>

  <div id="product-story" data-section="product-story">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Crafted for Comfort, Designed for Life"
      description="Experience the unparalleled luxury of CLINZA linen. Our garments boast superior fabric quality, exquisite texture, and exceptional breathability, ensuring ultimate comfort and timeless style. Meticulously tailored with premium stitching, each piece is a testament to sustainable elegance and lasting wear."
      metrics={[
        {
          value: "98%",
          title: "Breathability Score",
        },
        {
          value: "Sustainable",
          title: "Linen Source",
        },
        {
          value: "Hand-finished",
          title: "Tailoring Precision",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/line-green-thread-reels_23-2148212662.jpg?_wi=2"
      imageAlt="Cinematic close-up of luxury linen fabric"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="collections" data-section="collections">
      <ProductCardFour
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "shirt-1",
          name: "The Toned Linen Shirt",
          price: "$129",
          variant: "Sand Beige",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-beige-product-display-stage-with-circular-backdrop_84443-73926.jpg",
          imageAlt: "AI-matched sand beige linen shirt",
        },
        {
          id: "pants-1",
          name: "The Perfect Fit Trousers",
          price: "$159",
          variant: "Olive Green",
          imageSrc: "http://img.b2bpic.net/free-photo/lime-blue-table-isolated-orange_171337-13142.jpg",
          imageAlt: "AI-matched olive green linen pants",
        },
        {
          id: "combo-1",
          name: "The Harmonized Combo Set",
          price: "$259",
          variant: "Natural Tones",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-set-wedding-invitations-envelopes_23-2148461317.jpg",
          imageAlt: "AI-matched natural tone linen combo set",
        },
        {
          id: "shirt-2",
          name: "The Ocean Breeze Shirt",
          price: "$139",
          variant: "Blue Grey",
          imageSrc: "http://img.b2bpic.net/free-photo/company-young-friends-with-smartphones-walking-city_1328-689.jpg",
          imageAlt: "AI-matched blue-grey linen shirt",
        },
        {
          id: "pants-2",
          name: "The Sunset Hue Trousers",
          price: "$169",
          variant: "Terracotta",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-fashion-details-stylish-woman-purple-suit-walking-city-street-spring-summer-autumn-season-fashion-trend-holding-purse-trousers-trendy-shoes-footwear_285396-7005.jpg",
          imageAlt: "AI-matched terracotta linen pants",
        },
        {
          id: "combo-2",
          name: "The Urban Chic Combo",
          price: "$279",
          variant: "Charcoal Grey",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-white-hoodie-blue-jeans-posing-gray-background_89887-993.jpg",
          imageAlt: "AI-matched charcoal grey linen combo set",
        },
      ]}
      title="Your AI-Curated Collections"
      description="Explore linen shirts, pants, and combo sets perfectly matched to your AI-analyzed tone. Discover fashion designed just for you."
      tag="AI Collections"
      tagIcon={Sparkles}
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-talking-phone-medium-shot_23-2149213158.jpg",
          imageAlt: "Sarah Johnson, satisfied customer",
        },
        {
          id: "2",
          name: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-student-using-her-mobile-phone_1153-12.jpg",
          imageAlt: "Michael Chen, satisfied customer",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8dmsuf",
          imageAlt: "Image",
        },
        {
          id: "4",
          name: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/business-owners-preparing-their-store_23-2149300867.jpg",
          imageAlt: "David Kim, satisfied customer",
        },
        {
          id: "5",
          name: "Jessica Lee",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-representing-virgo-zodiac-sign_23-2151006269.jpg",
          imageAlt: "Jessica Lee, satisfied customer",
        },
      ]}
      cardTitle="Hear From Our Toned-Perfect Customers"
      cardTag="AI-Matched Success"
      cardTagIcon={Star}
      buttons={[
        {
          text: "Upload Your Photo",
          href: "#ai-analysis",
        },
      ]}
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "How does AI color matching work?",
          content: "Our AI analyzes your uploaded image to detect subtle nuances in your skin tone, undertone, and facial structure, then cross-references this with current fashion trends and color theory to recommend a personalized linen palette that perfectly complements you.",
        },
        {
          id: "faq2",
          title: "How is size recommended?",
          content: "The AI uses various data points from your profile and image analysis, alongside typical garment measurements, to provide highly accurate size recommendations, ensuring optimal fit and comfort.",
        },
        {
          id: "faq3",
          title: "Is the linen premium?",
          content: "Absolutely. CLINZA sources only the highest-grade, sustainably grown linen, known for its exceptional breathability, durability, and luxurious feel. Each garment undergoes rigorous quality checks and expert tailoring.",
        },
        {
          id: "faq4",
          title: "How accurate are recommendations?",
          content: "CLINZA's AI achieves over 95% accuracy in color and style recommendations, constantly learning and refining its algorithms with every user interaction to provide increasingly precise and satisfying results.",
        },
        {
          id: "faq5",
          title: "Delivery timeline?",
          content: "Standard delivery typically takes 3-5 business days. Expedited shipping options are available at checkout for faster delivery.",
        },
        {
          id: "faq6",
          title: "Return policy?",
          content: "We offer a hassle-free 30-day return policy for unworn and unwashed items. Simply initiate a return through your account, and we'll guide you through the process.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get to know more about CLINZA's AI fashion technology and our premium linen products."
      tag="AI Support"
      tagIcon={HelpCircle}
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Unlock Your Style"
      title="Ready to Find Your Perfect Match?"
      description="Upload your photo and let our AI transform your wardrobe experience. Discover the future of personalized fashion today."
      buttons={[
        {
          text: "Upload Your Photo",
          href: "#ai-analysis",
        },
        {
          text: "Explore Collections",
          href: "#collections",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Linen Shirts",
              href: "#collections",
            },
            {
              label: "Linen Pants",
              href: "#collections",
            },
            {
              label: "Combo Sets",
              href: "#collections",
            },
            {
              label: "AI Recommendations",
              href: "#ai-analysis",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About CLINZA",
              href: "#product-story",
            },
            {
              label: "Customer Stories",
              href: "#reviews",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="CLINZA"
      copyrightText="© 2024 CLINZA. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
