import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factory Traffic & Bay Interlock",
  description: "Factory traffic and bay interlock control foundation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
