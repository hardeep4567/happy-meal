import "./globals.css";
import { Fraunces, Work_Sans } from "next/font/google";
import ClientProviders from "@/components/common/ClientProviders";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-work-sans",
});

export const metadata = {
  metadataBase: new URL("https://happy-meal.example.com"),
  title: {
    default: "Happy Meal — Recipe Finder & Cookbook Index",
    template: "%s · Happy Meal",
  },
  description:
    "Search thousands of recipes by name, category or cuisine. Save your favourites, read the method, cook something good tonight.",
  keywords: ["recipes", "cooking", "meal ideas", "TheMealDB", "recipe finder"],
  openGraph: {
    title: "Happy Meal — Recipe Finder & Cookbook Index",
    description:
      "Search thousands of recipes by name, category or cuisine. Save your favourites and cook something good tonight.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#FBF6EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`min-h-screen font-sans text-ink antialiased ${fraunces.variable} ${workSans.variable}`}
      >
        <ClientProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}

