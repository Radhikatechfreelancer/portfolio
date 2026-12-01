import "./globals.css";
import { Manrope } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";

const font = Manrope({ subsets: ["latin"], display: "swap" });
const title = "Radha Gupta | Full-Stack and AI Engineer";
const description = "Radha Gupta builds AI agents, LLM workflows and automation with Next.js, Claude and AWS. PMP certified, based in Toronto.";

export const metadata = {
  metadataBase: new URL("https://radhagupta.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={font.className}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
