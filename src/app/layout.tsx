import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Konfed Media",
    template: "%s | Konfed Media"
  },
  description:
    "Premium media production and post-production for brands, creators, artists, and digital campaigns.",
  metadataBase: new URL("https://konfedmedia.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <div className="site-shell">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
