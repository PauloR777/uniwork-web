import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UniWork",
  description: "พื้นที่หางานและจ้างงานสำหรับนักศึกษา",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
