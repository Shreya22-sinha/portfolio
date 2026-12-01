import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Background from "@/components/Background";
import { profile } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "Shreya Sinha — Product Portfolio",
    template: "%s — Shreya Sinha",
  },
  description: `${profile.pitch} Open to Associate Product Manager roles.`,
  openGraph: {
    title: "Shreya Sinha — Product Portfolio",
    description: profile.pitch,
    url: profile.siteUrl,
    siteName: "Shreya Sinha",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#050b18",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Apply the saved light/dark choice before first paint, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get("theme");var t=q||localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <Background />
        <div className="relative z-10">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
