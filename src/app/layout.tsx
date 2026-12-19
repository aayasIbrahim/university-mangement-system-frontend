import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "@/providers";
import { Toaster } from "@/components/ui/toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Crestmont University | Where curiosity becomes impact",
    template: "%s | Crestmont University",
  },
  description:
    "Crestmont University is a leading teaching and research university offering 180+ undergraduate and graduate programs, a global community, and outstanding graduate outcomes.",
  keywords: [
    "Crestmont University",
    "university admissions",
    "undergraduate programs",
    "graduate programs",
    "higher education",
  ],
  openGraph: {
    title: "Crestmont University | Where curiosity becomes impact",
    description:
      "Discover 180+ programs, world-class faculty, and a community that spans the globe. Fall 2026 admissions are open.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        playfair.variable,
      )}
    >
      <Providers>
        <body className="flex min-h-full flex-col">
          {children}
          <Toaster />
        </body>
      </Providers>
    </html>
  );
}
