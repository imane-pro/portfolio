import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Imane Arroub — Développeuse IA & Data",
  description:
    "Portfolio d'Imane Arroub : machine learning, vision par ordinateur, agents IA et développement full stack. Design & UI/UX en projet personnel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-gray-100">
          <div className="h-24">
            <Navbar />
          </div>
          <main className="flex-1">{children}</main>
          <footer className="text-center text-sm text-gray-500 py-6">
            © {new Date().getFullYear()} Imane Arroub
          </footer>
        </div>
      </body>
    </html>
  );
}
