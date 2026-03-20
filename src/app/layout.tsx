import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BuildWatch AI — Satellite-Powered Construction Monitoring",
  description: "Real-time AI monitoring of Indian construction projects. Detect delays 6 months early, protect your investment, and get legal-ready reports.",
  keywords: "construction monitoring, satellite imagery, RERA, homebuyer, real estate AI, India",
  openGraph: {
    title: "BuildWatch AI",
    description: "Satellite-Powered Construction Monitoring for India",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
