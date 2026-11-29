import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AOSInit = dynamic(() => import("@/components/AOSInit"), { ssr: false });

export const metadata: Metadata = {
  title: "NileNites | Luxury Hotel & Travel Booking in Egypt",
  description: "Discover Egypt across the River Nile. Book 5-star hotels, luxury car rentals, and private pharaonic excursions with instant confirmation.",
  icons: {
    icon: "/img/Icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <AuthProvider>
          <AOSInit />
          <Navbar />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
