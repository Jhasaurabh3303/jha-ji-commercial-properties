import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ArchitecturalLoader } from "./architectural-loader";

export const viewport: Viewport = { width:"device-width", initialScale:1, viewportFit:"cover", themeColor:[{media:"(prefers-color-scheme: light)",color:"#f2f2f7"},{media:"(prefers-color-scheme: dark)",color:"#0b0c0e"}] };
export const metadata: Metadata = {
  metadataBase: new URL("https://jha-ji-commercial-properties.vercel.app"),

  title: {
    default: "Jha Ji Commercial Properties | Commercial Shops for Rent in Madhubani",
    template: "%s | Jha Ji Commercial Properties",
  },

  description:
    "Commercial shops and rooms for rent on NH-527B at Basauli Chowk, Rahika, Madhubani, Bihar, with access to Darbhanga Airport and regional markets. Ideal for retail and offices.",

  alternates: { canonical: "/" },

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
    "NH-527B Commercial Property",
    "Commercial Shops Near Darbhanga Airport",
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

    url: "https://jha-ji-commercial-properties.vercel.app",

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
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html: "try{var t=localStorage.getItem('jj-appearance');document.documentElement.dataset.theme=(t==='dark'||t==='light')?t:'system'}catch(e){}"}} /></head>
      <body>
        <ArchitecturalLoader />
        {children}
      </body>
    </html>
  );
}