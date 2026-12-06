import "./globals.css";

export const metadata = {
  title: "dAamour",
  description: "Discover the world of dAamour fragrances.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
