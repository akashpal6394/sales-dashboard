import "../styles/globals.css";
import React from "react";
import Header from "../components/Header";

export const metadata = {
  title: "Sales Dashboard",
  description: "Simple Sales dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-6xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
