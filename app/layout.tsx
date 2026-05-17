import "./globals.css"; // This includes Tailwind + your custom styles
import { Toaster } from "sonner";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from "../components/common/header/Header";
import Footer from "@/components/common/footer/Footer";
import AuthProvider from "@/components/common/auth/AuthProvider";
import { CartProvider } from "@/context/CartProvider";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: {
    default: "Edutics",
    template: "%s - Edutics",
  },
  description: "Edutics - Premium Online Course and Education Platform",
};

// Configure the font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // Choose only the weights you actually use
  variable: "--font-poppins", // This creates a CSS variable
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /**
   * Fetch the session once on the server.
   * Passing it to AuthProvider pre-populates the client-side session cache
   * so useSession() returns immediately without an extra /api/auth/session fetch.
   */
  const session = await auth();

  return (
    <html lang="en">
      <body className={`${poppins.variable} font-poppins`}>
        {/*
         * AuthProvider makes useSession() available to all Client Components.
         * Passing `session` avoids a loading flicker — the client already has
         * the session value from the server render.
         */}
        <AuthProvider session={session}>
          <CartProvider>
            <Header />
            {children}
            <Footer />
          </CartProvider>
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}
