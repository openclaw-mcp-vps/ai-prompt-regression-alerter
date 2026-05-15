import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Regression Alerter — Alert When Prompts Suddenly Perform Worse",
  description: "Monitors AI prompt performance metrics and alerts when quality drops below baseline. Built for AI-powered product teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f0763be1-4395-46e8-82f7-f0c0cbdb2170"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
