import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lakshan Perera | Cybersecurity-Focused Web Developer",
  description:
    "Portfolio of Lakshan Perera, a Cybersecurity Undergraduate and SOC Analyst Intern focused on application security, secure web development, and client-ready business systems.",
  openGraph: {
    title: "Lakshan Perera | Cybersecurity-Focused Web Developer",
    description:
      "Portfolio of Lakshan Perera, a Cybersecurity Undergraduate and SOC Analyst Intern focused on application security, secure web development, and client-ready business systems.",
    type: "website",
    siteName: "Lakshan Perera Portfolio",
    locale: "en_US"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
