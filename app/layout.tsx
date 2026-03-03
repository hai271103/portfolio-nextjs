import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nguyễn Trọng Hải - .NET Backend Developer Portfolio",
  description: "Personal portfolio of Nguyễn Trọng Hải - A passionate .NET Backend Developer with expertise in ASP.NET Core, Entity Framework Core, SQL Server and RESTful API development.",
  keywords: [".NET Developer", "Backend Developer", "ASP.NET Core", "C#", "Entity Framework", "SQL Server", "Portfolio"],
  authors: [{ name: "Nguyễn Trọng Hải" }],
  openGraph: {
    title: "Nguyễn Trọng Hải - .NET Backend Developer",
    description: "Personal portfolio showcasing my projects and skills in .NET development",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
