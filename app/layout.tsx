
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUNNET | Buy. Sell. Advertise.",
  description:
    "SUNNET is an online marketplace where businesses, individuals and service providers can advertise products, goods and services.",
  applicationName: "SUNNET",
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
