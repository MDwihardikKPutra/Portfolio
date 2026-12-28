import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dyko Putra — Photography, Notes, Books & Music",
  description: "Personal archive of Dyko Putra: photography, notes, books, and music.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#ffffff] text-[#0f2736] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
