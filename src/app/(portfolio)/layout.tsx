import type { Metadata } from "next";
import { Roboto, Noto_Sans_KR } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { site } from "@/data/portfolio";
import { ScrollProvider } from "@/components/ScrollProvider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const title = `${site.headline.join(" ")} — ${site.role}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  metadataBase: new URL("https://kwanghoon.dev"),
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon" }],
  },
  openGraph: {
    title,
    description: site.description,
    type: "website",
    url: "https://kwanghoon.dev",
    siteName: site.mark,
    locale: "ko_KR",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/twitter-image"],
  },
};

export const viewport = {
  themeColor: "#07090c",
  colorScheme: "dark" as const,
  width: "device-width" as const,
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${roboto.variable} ${noto.variable} antialiased`}>
      <body>
        {children}
        <ScrollProvider />
        {/* 방문자 집계. 주소가 Vercel 서버에만 있어 로컬에서는 넣지 않는다 */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
