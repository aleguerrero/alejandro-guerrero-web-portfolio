import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "./components/Header";
import { Special_Gothic_Expanded_One } from "next/font/google";
import "./globals.css";

const specialGothic = Special_Gothic_Expanded_One({
  weight: "400",          // solo existe en 400, y como no es variable hay que indicarlo
  subsets: ["latin"],
  display: "swap",
  variable: "--font-special-gothic",
});

export const metadata: Metadata = {
  title: "ALEJANDRO GUERRERO",
  description: "Portfolio de proyectos",
  icons: {
    icon: [{ url: "/favicon.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={specialGothic.variable}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
