import { Montserrat } from "next/font/google";

/**
 * Une seule police variable (toutes les graisses dans un fichier),
 * auto-hébergée par Next.js : aucune requête vers Google au chargement.
 */
export const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
