import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mokhamad Dwihardik Kusuma Putra | Cloud Operations & Web Engineer",
  description:
    "Cloud Operations, IT Infrastructure, and Web Engineer based in Jakarta. Tencent Cloud, Kubernetes TKE, Linux, MikroTik, SLA Governance, React & Laravel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#fbfaf6] text-[#0f2736] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
