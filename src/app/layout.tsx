import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { brand, hero } from "@/lib/content";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: hero.sub,
  keywords: [
    "MokshaSetu",
    "digital legacy",
    "unclaimed assets India",
    "nominee",
    "estate planning India",
    "Account Aggregator",
    "India Stack",
    "DPDP Act",
  ],
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description: hero.sub,
    siteName: brand.name,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('mokshasetu-theme');var l=t?t==='light':window.matchMedia('(prefers-color-scheme: light)').matches;if(l)document.documentElement.classList.add('light')}catch(e){}})()",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-graphite font-sans text-mist">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

