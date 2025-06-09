import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { useState } from "react";
export const metadata: Metadata = {
  title: "Azure & Bloom",
  description: "Tienda de productos de belleza y Swimsuits",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (
    <html lang="en">
      <body suppressHydrationWarning className= "flex min h-full flex-col bg-nopaleta">
        
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
