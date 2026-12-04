/*
 * Julian Knight-Alvarez and Yassine Ouzzi | December 4, 2026
 * This is the root layout that wraps every page of the IMR Movies site.
 * It takes the page content as children.
 * It wraps the app in AuthProvider so every page knows who is logged in, and adds the Navbar and Footer.
 * It outputs the html and body tags with the navbar on top, the page in the middle and the footer at the bottom.
 */
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "IMR Movies",
  description: "Internet Movies Rental Company movie portal",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-zinc-950 text-white">
        <AuthProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
};

export default RootLayout;
