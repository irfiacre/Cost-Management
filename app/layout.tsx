"use client";
import React from "react";
import { Nunito } from "next/font/google";
import "./globals.css";
import { primaryColorBg } from "@/constants/values";
import { ToastContainer } from "react-toastify";
import Head from "next/head";
import { SessionProvider } from "next-auth/react";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900", "1000"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
        <title>eShuli</title>
      </head>
      <body
        className={nunito.className}
        style={{ backgroundColor: primaryColorBg }}
        suppressHydrationWarning
      >
        <Head>
          <title>eShuli</title>
        </Head>
        <ToastContainer />
        {children}
      </body>
    </html>
  );
}
