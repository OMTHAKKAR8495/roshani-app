import type { Metadata } from "next";
import "./globals.css";
import { LmsProvider } from "@/lib/lms-store";

export const metadata: Metadata = {
  title: "Roshani Technologies | LMS Dashboard",
  description:
    "Student, Faculty, and Admin LMS Dashboards for Roshani Technologies Pvt. Ltd.",
  icons: {
    icon: "/dashboard/roshani-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#003B3B" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Roshani Portal" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/dashboard/roshani-logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <LmsProvider>{children}</LmsProvider>
      </body>
    </html>
  );
}
