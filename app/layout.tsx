import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intervu AI | Blazing Fast Real-Time AI Mock Interviews",
  description:
    "A real-time AI interviewer that conducts live coding interviews with voice interaction, intelligent feedback, and performance-based assessment.",
  openGraph: {
    title: "Intervu AI | Blazing Fast Real-Time AI Mock Interviews",
    description:
      "A real-time AI interviewer that conducts live coding interviews with voice interaction, intelligent feedback, and performance-based assessment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable}`}>
      <body className="antialiased font-body selection:bg-emerald-500/20 selection:text-emerald-300">
        {children}
      </body>
    </html>
  );
}
