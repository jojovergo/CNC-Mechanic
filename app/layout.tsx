import "./globals.css";
import { Orbitron } from "next/font/google";
import { FaWhatsapp } from "react-icons/fa";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "CNC Mechanic",
  description: "Reliable car repairs and servicing at your doorstep.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* PWA Meta */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1D4ED8" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className={orbitron.className + " relative"}>
        {children}

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/+27 70 399 7597" // replace with your number
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg animate-pulse z-50"
        >
          <FaWhatsapp size={30} />
        </a>
      </body>
    </html>
  );
}


