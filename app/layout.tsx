import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Shiwam Yadav — Full Stack Developer & AI Product Engineer",
  description:
    "Personal portfolio of Shiwam Yadav, a senior full stack developer in Kolkata with 3+ years of experience building React, Next.js, and AI-powered products.",
  openGraph: {
    title: "Shiwam Yadav — Full Stack Developer",
    description:
      "I build interfaces that think as fast as the people using them. Senior full stack developer in Kolkata shipping React, Next.js, and AI products.",
    type: "website",
  },
};

const themeInitScript = `(function(){try{var s=localStorage.getItem("sy-theme");if(s==="light"||s==="dark"){document.documentElement.setAttribute("data-theme",s)}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
