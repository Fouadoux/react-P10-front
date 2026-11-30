import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

/**
 * Manrope font, exposed as the `--font-manrope` CSS variable.
 * next/font downloads the fonts at build time and serves them from our own domain.
 */
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

/** Inter font, exposed as the `--font-inter` CSS variable. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

/** Default title and description of every page (a page can override them with its own `metadata`). */
export const metadata: Metadata = {
  title: "Abricot",
  description: "Gestion de projet collaboratif",
};

/**
 * Root layout of the whole app (logged-in pages, login, register, 404): the `<html lang="fr">` and `<body>` tags,
 * with the two font variables.
 *
 * @param props the props given by Next; `children` is the layout or page of the current URL
 * @returns the `<html>` document
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
