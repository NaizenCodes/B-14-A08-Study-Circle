import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cacheLife } from "next/cache";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StudyCircle - Community Learning Groups",
  description: "Create, join and manage study groups in your local area",
};

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = await getCurrentYear();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-base-100 text-base-content antialiased`}
      >
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-base-100">
            <Suspense fallback={<div className="h-16 bg-base-100" />}>
              <Navbar />
            </Suspense>
            <main className="flex-1 bg-base-100">{children}</main>

            {/* Footer */}
            <footer className="footer footer-center p-8 bg-[#ede6db] dark:bg-base-200 text-[#2b1d1f] dark:text-base-content border-t border-[#bf1945]/20">
              <aside className="space-y-1">
                <p className="font-extrabold text-xl text-primary tracking-tight">
                  StudyCircle
                </p>
                <p className="font-medium opacity-85">
                  Connecting learners • Building communities
                </p>
                <p className="text-xs opacity-65 pt-1">
                  © {currentYear} StudyCircle. All rights reserved.
                </p>
              </aside>
            </footer>
          </div>
          <Toaster position="top-right" reverseOrder={false} />
        </ThemeProvider>
      </body>
    </html>
  );
}
