import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "./components/providers/StoreProvider";
import { Toaster } from "./components/ui/toaster";

const geistSans = { variable: "--font-geist-sans" };
const geistMono = { variable: "--font-geist-mono" };

export const metadata: Metadata = {
  title: "QuickSlot - Business Management Platform",
  description: "Streamline your business operations with QuickSlot",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreProvider>
          {children}
          <Toaster />
        </StoreProvider>
      </body>
    </html>
  );
}
