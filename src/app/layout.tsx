import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    { path: "../../public/fonts/instrument-serif-regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  adjustFontFallback: false,
});

const dmSans = localFont({
  src: "../../public/fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/mark.svg" },
  openGraph: { type: "website", locale: "en_GB", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fffdfa" }, { media: "(prefers-color-scheme: dark)", color: "#1a1815" }],
};

const themeScript = `try{var t=localStorage.getItem('lumi-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${instrumentSerif.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
