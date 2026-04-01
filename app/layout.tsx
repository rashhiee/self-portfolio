import { Cormorant_Garamond, DM_Sans , Cinzel , Bodoni_Moda} from "next/font/google";
import "./globals.css";



const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"]
});

const smoochSans = Cinzel({
  subsets: ["latin"],
  weight: [ "400", "700", "900"],
  variable: "--font-smooch",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"]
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
      <body className={`${cormorantGaramond.variable} ${dmSans.variable} ${smoochSans.variable}  ${bodoniModa.variable}  font-sans antialiased bg-[#f0ebe0] text-[#1a1a2e]`}>
        {children}
      </body>
    </html>
  );
}
