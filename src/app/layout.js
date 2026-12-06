import { Manrope } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/redux/ReduxProvider";

const manrope = Manrope({
  subsets: ["latin"],
});

export const metadata = {
  title: "d'Aamour",
  description: "Discover the world of d'Aamour fragrances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
