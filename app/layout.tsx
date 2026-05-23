import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pivo.Labs",
  description: "Personal AI/Automation Playground",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-gray-50">
        {children}
      </body>
    </html>
  );
}
