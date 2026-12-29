import { Proza_Libre, Montserrat, Kaushan_Script } from "next/font/google";

export const playfulHeading = Proza_Libre({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-playful-heading",
});
export const playfulBody = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playful-body",
});
export const playfulScript = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-playful-script",
});
