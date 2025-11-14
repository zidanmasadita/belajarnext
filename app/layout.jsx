import { Gabarito } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Utilities/Navbar";

const gabarito = Gabarito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata = {
  title: "Nonton Pilem",
  description: "Website nonton pilem by zidan masadita",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${gabarito.className} bg-secondary`}>
        <div>
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
