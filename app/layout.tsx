import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Яо Ван - Центр традиційної китайської медицини",
  description:
    "Цілісна китайська медицина, акупунктура, фітотерапія, масаж Туй На та діагностика для природного балансу.",
  keywords: [
    "традиційна китайська медицина",
    "акупунктура",
    "фітотерапія",
    "Туй На",
    "Yao Wang",
    "Яо Ван",
  ],
  icons: {
    icon: "/favicon.jpg",
    shortcut: "/favicon.jpg",
    apple: "/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider signInUrl="/sign-in">
      <html lang="uk" suppressHydrationWarning data-scroll-behavior="smooth">
        <body className="font-sans">
          <ThemeProvider>
            <ToastProvider>{children}</ToastProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
