import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "LIFE IN PROGRESS — 2027",
  description: "A personal research wall for a life in progress."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
