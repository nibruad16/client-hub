import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Client Hub",
  description: "Keep your clients and your notes about them in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body>
        <header className="border-b border-line bg-card">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
            <p className="text-lg font-semibold tracking-tight">Client Hub</p>
            <p className="text-sm text-muted">Demo with invented clients</p>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8 sm:py-10">{children}</main>
      </body>
    </html>
  );
}
