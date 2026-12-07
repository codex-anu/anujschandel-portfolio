import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Anuj Chandel — Aspiring AI Engineer", description: "Anuj Chandel builds thoughtful software and explores the possibilities of AI.", openGraph: { title: "Anuj Chandel — Aspiring AI Engineer", description: "Building intelligent solutions through code, curiosity and creativity." } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
