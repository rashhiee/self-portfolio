import { Cormorant_Garamond, DM_Sans, Smooch_Sans, Bodoni_Moda } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

const smoochSans = Smooch_Sans({
  subsets: ["latin"],
  variable: "--font-smooch",
  weight: ["100", "400", "700", "900"],
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Muhammed Rashid | Full Stack Engineer",
  description: "Portfolio of Muhammed Rashid, specializing in backend architecture and elegant engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${cormorantGaramond.variable} ${dmSans.variable} ${smoochSans.variable} ${bodoniModa.variable} font-sans antialiased bg-[#f0ebe0] text-[#1a1a2e]`}>
        {children}
      </body>
    </html>
  );
}
