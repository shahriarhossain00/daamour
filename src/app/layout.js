import { Manrope, Cormorant_Garamond } from "next/font/google";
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
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata = {
  title: "d'Aamour",
  description: "Discover the world of d'Aamour fragrances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${cormorant.variable} ${manrope.className}`}>
        <ReduxProvider>{children}</ReduxProvider>
        <ScrollReveal />
      </body>
    </html>
  );
}
