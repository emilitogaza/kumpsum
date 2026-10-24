import type { Metadata, Viewport } from "next";
import { Zalando_Sans_SemiExpanded } from "next/font/google";
import { HoverFill } from "@/components/hover-fill";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const zalandoSans = Zalando_Sans_SemiExpanded({
  variable: "--font-zalando",
  subsets: ["latin"],
  // Next has no metrics for this font, so the fallback is sized to match in globals.css.
  adjustFontFallback: false,
  fallback: ["Kumpan Fallback", "sans-serif"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const SITE_NAME = "Kumpsum";
const SITE_TITLE = "Svensk lorem ipsum med öl \\ Kumpsum";
const SITE_DESCRIPTION =
  "En lorem ipsum-generator med svenska bokstäver (åäö) och gott om öl. Välj ord, meningar eller stycken.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s \\ ${SITE_NAME}`,
    default: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: {
      template: `%s \\ ${SITE_NAME}`,
      default: SITE_TITLE,
    },
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "sv_SE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: {
      template: `%s \\ ${SITE_NAME}`,
      default: SITE_TITLE,
    },
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sv"
      className={`${zalandoSans.variable} h-full antialiased selection:bg-brand selection:text-brand-foreground`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
        <HoverFill />
      </body>
    </html>
  );
}
