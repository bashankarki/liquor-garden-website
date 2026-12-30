import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liquor Garden | Urbandale, Iowa",
  description: "Visit Liquor Garden in Urbandale, Iowa for a welcoming local selection of spirits, wine, beer and more. Call or stop by today.",
  keywords: ["Liquor Garden", "liquor store", "Urbandale Iowa", "spirits", "wine", "beer"],
  openGraph: {
    title: "Liquor Garden | Urbandale, Iowa",
    description: "A neighborhood destination for your next great find.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
