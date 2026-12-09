import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
export const metadata: Metadata = {
  title: "GCV Nexus | Community-led Pi ecosystem concept",
  description: "A community-led concept for Pure PI research, voluntary GCV commerce, Pi payments and transparent global participation."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><head><Script src="https://sdk.minepi.com/pi-sdk.js" strategy="beforeInteractive" /></head><body>{children}</body></html>;
}
