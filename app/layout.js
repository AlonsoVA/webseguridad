import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata = {
  title: "Carrera Urbana 2026 — Inscripción",
  description:
    "Inscríbete a la carrera: recogida de kit 18 de abril, salida el domingo 19 de abril de 2026.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} ${bebas.variable}`}>
      <body className="font-sans">
        <AuthProvider>
          <div className="flex min-h-dvh flex-col">
            <Navbar />
            <main className="flex min-h-0 flex-1 flex-col">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
