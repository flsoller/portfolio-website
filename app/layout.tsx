import type { Metadata } from "next";
// Fonts are self-hosted from npm (Fontsource) so builds never depend on fetching Google Fonts
import "@fontsource-variable/ibm-plex-sans";
import "@fontsource-variable/martian-mono";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const description =
  "Team Lead for MSA Grid AI & Core at Safety io. Hands-on with AWS serverless architectures, event-driven platforms, agentic AI on Bedrock, and PostgreSQL.";

export const metadata: Metadata = {
  title: "Florian Soller - Team Lead & Backend Engineer",
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://flsoller.dev",
    siteName: "Florian Soller",
    title: "Florian Soller - Team Lead & Backend Engineer",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Florian Soller - Team Lead & Backend Engineer",
    description,
  },
  metadataBase: new URL("https://flsoller.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <div style={{ flex: 1 }}>
          {children}
          <Analytics />
        </div>
        <Footer />
      </body>
    </html>
  );
}
