import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#6B7D5C",
};

export const metadata: Metadata = {
  title: "QOVIA — AI-Powered Exam Preparation for Pakistan",
  description:
    "Master Matric, Intermediate, MDCAT, ECAT, NUST NET, CSS, PMS, FPSC, SPSC, STS & teaching exams on one calm, adaptive AI learning platform.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192.svg", type: "image/svg+xml" },
      { url: "/icons/icon-512.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/icon-192.svg", type: "image/svg+xml" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "QOVIA",
  },
  keywords: [
    "QOVIA",
    "MDCAT preparation",
    "ECAT",
    "CSS Pakistan",
    "FPSC",
    "SPSC",
    "Matric MCQs",
    "Intermediate exam prep",
    "AI learning Pakistan",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-clip max-w-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#F2F3F5] text-[#1B201C] selection:bg-[#6B7D5C] selection:text-white overflow-x-clip max-w-full">
        {children}
      </body>
    </html>
  );
}
