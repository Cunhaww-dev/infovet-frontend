import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Infovet",
  description: "Prontuário digital veterinário",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={cn(publicSans.variable, "h-full")}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
