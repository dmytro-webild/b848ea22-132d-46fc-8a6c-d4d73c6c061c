import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'CLINZA | AI-Powered Luxury Linen Fashion',
  description: 'Discover your perfect style with CLINZA\'s AI-powered fashion assistant. Explore luxury linen garments tailored to your unique skin tone and preferences. Experience personalized shopping, cinematic storytelling, and premium quality.',
  keywords: ["AI fashion, luxury linen, personalized style, fashion tech, product detail page, Clinza, smart fashion, AI styling, premium clothing"],
  openGraph: {
    "title": "CLINZA | AI-Powered Luxury Linen Fashion",
    "description": "Experience personalized fashion with CLINZA's AI. Find luxury linen tailored to your unique tone.",
    "url": "https://www.clinza.com",
    "siteName": "CLINZA",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/still-life-sustainability-concept-arrangement_23-2148996994.jpg",
        "alt": "Luxury AI-selected linen shirt"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "CLINZA | AI-Powered Luxury Linen Fashion",
    "description": "Experience personalized fashion with CLINZA's AI. Find luxury linen tailored to your unique tone.",
    "images": [
      "http://img.b2bpic.net/free-photo/still-life-sustainability-concept-arrangement_23-2148996994.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
