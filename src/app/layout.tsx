import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"), // Deployment ke baad apna domain yaha replace karna

  title: {
    default: "Jha Ji Commercial Properties | Commercial Shops for Rent in Madhubani",
    template: "%s | Jha Ji Commercial Properties",
  },

  description:
    "Premium commercial shops and rooms available for rent at Basauli Chowk, Rahika, Madhubani Road, Bihar. Ideal for offices, showrooms, medical stores, salons, cafes and growing businesses.",

  keywords: [
    "Commercial Shop for Rent",
    "Shop for Rent Madhubani",
    "Commercial Property Bihar",
    "Office Space Madhubani",
    "Shop Rahika",
    "Shop Basauli Chowk",
    "Jha Ji Commercial Properties",
    "Commercial Rooms",
    "Shop Rental Bihar",
  ],

  authors: [
    {
      name: "Jha Ji Commercial Properties",
    },
  ],

  creator: "Jha Ji Commercial Properties",

  publisher: "Jha Ji Commercial Properties",

  openGraph: {
    title: "Jha Ji Commercial Properties",
    description:
      "Premium commercial shops & rooms available for rent in Madhubani, Bihar.",

    url: "https://your-domain.vercel.app",

    siteName: "Jha Ji Commercial Properties",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/images/official.jpg",
        width: 1200,
        height: 630,
        alt: "Jha Ji Commercial Properties",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Jha Ji Commercial Properties",
    description:
      "Premium commercial shops & rooms available for rent in Madhubani, Bihar.",

    images: ["/images/official.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  category: "Business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}