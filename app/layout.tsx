import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guaranteed Transmission | San Antonio Transmission Repair",
  description: "San Antonio transmission repair, diagnostics, rebuilds, clutch, CV axle, 4x4, diesel and fleet service. Call Guaranteed Transmission for a free estimate.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
