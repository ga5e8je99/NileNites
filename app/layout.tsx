import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AOSInit = dynamic(() => import("@/components/AOSInit"), { ssr: false });

export const metadata: Metadata = {
  title: "نايل نايتس | NileNites - حجز الفنادق الفاخرة والرحلات النيلية في مصر",
  description: "اكتشف سحر مصر على ضفاف النيل. احجز فنادق 5 نجوم، ليموزين وسيارات فارهة، ورحلات نيلية خاصة مع تأكيد فوري.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className="font-sans min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <LanguageProvider>
          <AuthProvider>
            <AOSInit />
            <Navbar />
            <div className="flex-1">
              {children}
            </div>
            <Footer />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
