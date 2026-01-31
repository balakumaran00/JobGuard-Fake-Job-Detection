import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JobGuard | Fake Job Posting Detection",
  description: "Detect fake job postings instantly with NLP + ML.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
