import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico, Roboto } from "next/font/google";
import { StatusFeedbackProvider } from "@/components/ui/status-feedback";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const headerFont = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-header",
});

const logoFont = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-logo",
});

export const metadata: Metadata = {
  title: "UnlistedScripts — Buy & Track Unlisted Shares",
  description: "Discover, track and invest in unlisted shares with live prices and secure checkout.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${logoFont.variable} ${headerFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StatusFeedbackProvider>{children}</StatusFeedbackProvider>
      </body>
    </html>
  );
}
