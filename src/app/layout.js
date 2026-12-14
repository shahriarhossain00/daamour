import { Manrope, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import "./animations.css";
import ReduxProvider from "@/redux/ReduxProvider";
import ScrollReveal from "@/components/animations/ScrollReveal";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300"],
  variable: "--font-inter",
});

export const metadata = {
  title: "d'Aamour",
  description: "Discover the world of d'Aamour fragrances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${cormorant.variable} ${inter.variable} ${manrope.className}`}
      >
        <ReduxProvider>
          <div className="overflow-x-clip">{children}</div>
        </ReduxProvider>
        <ScrollReveal />
      </body>
    </html>
  );
}
