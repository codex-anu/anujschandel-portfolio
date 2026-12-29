import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.anujschandel.me";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anuj Chandel — Aspiring AI Engineer",
  description: "Anuj Chandel is a computer science student and aspiring AI engineer building thoughtful software and exploring intelligent technology.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Anuj Chandel",
    title: "Anuj Chandel — Aspiring AI Engineer",
    description: "Thoughtful software, curious experiments, and a journey into AI.",
    images: [{ url: "/anuj-chandel.jpg", width: 1200, height: 630, alt: "Anuj Chandel" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Chandel — Aspiring AI Engineer",
    description: "Thoughtful software, curious experiments, and a journey into AI.",
    images: ["/anuj-chandel.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
