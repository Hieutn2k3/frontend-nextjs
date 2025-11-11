"use client";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { Button, ConfigProvider } from "antd";
import { useEffect, useState } from "react";
import { store } from "@/redux/store";
import { Provider } from "react-redux";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // Không render nút toggle cho đến khi mount
  if (!mounted) return <></>;
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConfigProvider
          theme={{
            token: {
              // MÀU CAM CHUẨN (Tiki-style)
              colorPrimary: "#ee4d2d",
              colorPrimaryHover: "#f55f3e",
              colorPrimaryActive: "#d33b1f",
              colorText: "black", // Text xám nhạt
              colorTextSecondary: "#b0b0b0",
              colorTextDisabled: "#808080",
            },
            components: {
              Button: {
                colorPrimary: "#ee4d2d",
                colorPrimaryHover: "#f55f3e",
                colorPrimaryActive: "#d33b1f",
                colorText: "#ffffff",
              },
            },
          }}
        >
          <Provider store={store}>{children}</Provider>
        </ConfigProvider>
      </body>
    </html>
  );
}
