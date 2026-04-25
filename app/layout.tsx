import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SRAMS",
  description:
    "School Registration and Accounts Monitoring System for private K-12 operations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
