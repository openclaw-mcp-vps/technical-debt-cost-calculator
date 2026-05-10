import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Technical Debt Cost Calculator",
  description: "Calculate the true cost of technical debt in your codebase. Analyze GitHub repositories, quantify monetary impact, and prioritize fixes with ROI projections."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c7a4fedc-d379-42f8-b262-04d23f3e6b4e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
