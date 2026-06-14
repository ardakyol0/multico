import type { Metadata } from "next";
// @ts-ignore
import "./globals.css";

export const metadata: Metadata = {
  title: "Multico Medya — The Voice of Sports in Turkey",
  description:
    "Multico Medya is Turkey's premier sports media agency specializing in American Football and Flag Football. Sports marketing, content creation, event management and social media.",
  openGraph: {
    title: "Multico Medya",
    description: "Bringing the Gridiron to the Spotlight: The Voice of Sports in Turkey",
    images: [
      "https://multicomedya.com/wp-content/uploads/2026/06/multico_medya_logo.png",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a0a0a]">{children}</body>
    </html>
  );
}
