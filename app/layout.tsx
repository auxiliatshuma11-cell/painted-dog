import type { Metadata } from "next";
import "./globals.css";
import { AuthModalProvider } from "@/components/AuthModal";

export const metadata: Metadata = {
  title: "Painted Dog Conservation",
  description:
    "Dedicated to conserving the endangered African wild dog, also known as the painted dog.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthModalProvider>{children}</AuthModalProvider>
      </body>
    </html>
  );
}
