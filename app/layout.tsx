import type { Metadata } from "next";
import { Header } from "~/widgets/header";
import { Footer } from "~/widgets/footer";
import { Notifications } from "~/shared/ui/notifications";
import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  title: "Lune — Fine Jewelry",
  description: "There you can find your dream jewelry.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Playfair+Display:wght@400..900&display=swap"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Notifications />
      </body>
    </html>
  );
}
