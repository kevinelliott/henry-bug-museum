import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bug Museum 🐛 | Famous Software Bugs That Changed History",
  description: "A gallery of infamous software bugs that crashed systems, cost billions, and changed the world. From Y2K to Log4Shell, explore the bugs that made history.",
  openGraph: {
    title: "The Bug Museum 🐛",
    description: "Famous software bugs that changed history",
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
      <body className="antialiased text-gray-100">
        {children}
      </body>
    </html>
  );
}
