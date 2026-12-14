import type { Metadata, Viewport } from "next";
import { Estedad, Inter } from "next/font/google";
import { InlineScript } from "@/components/inline-script";
import { settingsScript } from "@/lib/settings-script";
import "./globals.css";

const estedad = Estedad({ variable: "--font-estedad", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "My Library", template: "%s | My Library" },
  description: "Books, events and memories from Eindhoven. A student prototype with example content.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The script below sets the text size and other settings on <html> before React starts.
    <html lang="en" className={`${estedad.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        <InlineScript html={settingsScript} />
        {children}
      </body>
    </html>
  );
}
