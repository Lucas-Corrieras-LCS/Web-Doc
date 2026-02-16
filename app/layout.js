import "./globals.css";
import { Inter } from "next/font/google";
import { KarmaProvider } from "./context/KarmaContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Koro IA",
  description: "Votre assistant personnel pour un avenir meilleur.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${inter.className} bg-black text-white overflow-hidden`}
      >
        <KarmaProvider>{children}</KarmaProvider>
      </body>
    </html>
  );
}
