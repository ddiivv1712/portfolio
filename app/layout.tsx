import "../global.css";
import { Inter } from "@next/font/google";
import LocalFont from "@next/font/local";
import { Metadata } from "next";
import { Analytics } from "./components/analytics";

export const metadata: Metadata = {
  title: {
    default: "Divyansh Devanand - Portfolio",
    template: "%s | Divyansh Devanand",
  },
  description: " Aspiring IT Student specializing in Cybersecurity and Full-Stack Development. ISC2 CC Certified with experience in penetration testing, web development, and cloud technologies.",
  openGraph: {
    title: "Divyansh Devanand - Portfolio",
    description:
      "Aspiring IT Student specializing in Cybersecurity and Full-Stack Development. ISC2 CC Certified with experience in penetration testing, web development, and cloud technologies.",
    url: "https://divyanshdevanand.com",
    siteName: "Divyansh Devanand",
    images: [
      {
        url: "https://divyanshdevanand.com/og.png",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en-US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Divyansh Devanand",
    card: "summary_large_image",
  },
  icons: {
    shortcut: "/favicon.png",
  },
};
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const calSans = LocalFont({
  src: "../public/fonts/CalSans-SemiBold.ttf",
  variable: "--font-calsans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={[inter.variable, calSans.variable].join(" ")}>
      <head>
        <Analytics />
      </head>
      <body
        className={`bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
          }`}
      >
        {children}
      </body>
    </html>
  );
}
