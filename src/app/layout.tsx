import type { Metadata, Viewport } from "next";
import "./globals.css";
import SavedToast from "@/components/SavedToast";

export const metadata: Metadata = {
  title: "DayFlow",
  description: "Plan your day with friends",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#030712",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh antialiased">
        {children}
        <SavedToast />
      </body>
    </html>
  );
}
