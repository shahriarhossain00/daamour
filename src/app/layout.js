import "./globals.css";
import ReduxProvider from "@/redux/ReduxProvider";

export const metadata = {
  title: "d'Aamour",
  description: "Discover the world of d'Aamour fragrances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
