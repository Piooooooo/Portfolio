import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { ScrollProgress, Spotlight } from "@/components/site/motion";
import MotionProvider from "@/components/site/motion-provider";
import { siteUrl, siteName } from "@/lib/site";

const sora = Sora({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Affif Chowdhury | CSE Student Portfolio",
  description:
    "Portfolio of a Computer Science and Engineering student focused on full-stack development and internship opportunities.",
  applicationName: "Developer Portfolio",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Affif Chowdhury" }],
  creator: "Affif Chowdhury",
  category: "Technology",
  keywords: [
    "Affif Chowdhury",
    "CSE Student",
    "Software Engineer Portfolio",
    "Next.js Portfolio",
    "Full Stack Developer",
  ],
  openGraph: {
    title: "Affif Chowdhury | CSE Student Portfolio",
    description:
      "Portfolio showcasing projects, skills, and experience for internship and junior developer opportunities.",
    type: "website",
    locale: "en_US",
    siteName,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affif Chowdhury | CSE Student Portfolio",
    description:
      "Portfolio showcasing projects, skills, and experience for internship and junior developer opportunities.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${sora.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        {/* Applies the saved/system theme before first paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`,
          }}
        />
        {/* Without JS the reveal never fires, so the rules must start visible. */}
        <noscript>
          <style>{`.rule-grow{transform:scaleX(1)}`}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Ambient layer sits above the body background, below all content. */}
        <div className="ambient" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <ScrollProgress />
        <Spotlight />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
