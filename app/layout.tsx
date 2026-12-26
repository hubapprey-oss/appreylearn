import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AppreyLearn | Knowledge for Everyone. Skills for the Future.",
  description: "AppreyLearn is a digital learning platform for learners in Ghana and beyond, offering structured courses, practical lessons, educational resources and assessments across SHS, TVET/CTVET, HND, university, postgraduate and professional pathways.",
  manifest: "/manifest.webmanifest",
  applicationName: "AppreyLearn"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}