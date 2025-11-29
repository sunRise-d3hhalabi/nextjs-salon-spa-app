import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shay Salon & Spa (div)",
  description: "A modern salon and spa finder in your local twon!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
