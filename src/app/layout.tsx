import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexlevr — Hero Section Rebuild",
  description:
    "Responsive Next.js + Tailwind CSS rebuild of the Nexlevr hero section.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans overflow-x-hidden">{children}</body>
    </html>
  );
}
