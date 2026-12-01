import "./globals.css";
import { siteConfig } from "@/data/site-config";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || "";
const logoUrl = siteUrl
  ? new URL(siteConfig.logo, siteUrl).toString()
  : undefined;

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "KamTech | Software & Technology Solutions",
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: siteUrl ? { canonical: siteUrl } : undefined,
  icons: {
    icon: siteConfig.logo,
    apple: siteConfig.logo,
  },
  openGraph: {
    title: "KamTech | Software & Technology Solutions",
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    ...(siteUrl ? { url: siteUrl } : {}),
    images: logoUrl
      ? [
          {
            url: logoUrl,
            width: 447,
            height: 447,
            alt: "KamTech logo",
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: "KamTech | Software & Technology Solutions",
    description: siteConfig.description,
    images: logoUrl ? [logoUrl] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
