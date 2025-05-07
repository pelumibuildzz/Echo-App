import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Echo - Your Voice at CU",
  description: "Bridge the gap between students and management. Create waves, rally support, track change.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-primary-light">
        {children}
      </body>
    </html>
  );
}
