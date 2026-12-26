import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AppreyLearn | Learn. Practise. Build.",
  description: "A practical digital learning platform for Ghanaian TVET and engineering learners.",
  manifest: "/manifest.webmanifest",
  applicationName: "AppreyLearn"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}