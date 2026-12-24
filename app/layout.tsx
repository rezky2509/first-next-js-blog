"use-client"

import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Shadcn Dark mode 
import { ThemeProvider } from "@/components/ui/theme-provider"
import { cn } from "@/lib/utils";
import { ConvexClientProvider } from "@/components/web/ConvexClientProvider";
// https://ui.shadcn.com/docs/components/radix/sonner
import { Toaster } from "@/components/ui/sonner";

const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});


// This is the root layout. 
// or AKA the root page. 

// This page wrap all the children pages
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'Nextnoob',
    template: '%s | Nextnoob',
  },
  description: "Stupidly Simple Blog Web App",
  // This is for google search console
  verification: {
    google: process.env.NEXT_GOOGLE_SEARCH_CONSOLE
  }
};

// This is the root layout that is accessible publically
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-mono", jetbrainsMono.variable)}
      suppressHydrationWarning
    >
      {/* // Read documentation on NextJS-Jargo */}
      {/* Set as the root layout */}
      <body className="min-h-full flex flex-col">
        {/* Wrap the dark theme mode within this tag */}
        <ThemeProvider 
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
        >
          <main className="max-w-7xl mx-auto w-full px-4 md:px-6 lg:px-8">
            <ConvexClientProvider>
              {children}
            </ConvexClientProvider>
            {/* Initialize or set the toast */}
            <Toaster closeButton/>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
