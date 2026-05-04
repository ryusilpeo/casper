import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Casper",
  description: "AI-powered technical spec generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        theme: dark,
        variables: {
          colorPrimary: "#00c8d4",
          colorBackground: "#111114",
          borderRadius: "0.625rem",
        },
        elements: {
          card: "bg-bg-surface border border-border-subtle shadow-none",
          headerTitle: "text-text-primary font-bold",
          headerSubtitle: "text-text-muted",
          socialButtonsBlockButton: "bg-bg-elevated border-border-subtle hover:bg-bg-subtle transition-colors",
          socialButtonsBlockButtonText: "text-text-primary font-medium",
          dividerLine: "bg-border-subtle",
          dividerText: "text-text-faint",
          formLabelRef: "text-text-secondary font-medium",
          formButtonPrimary: "bg-accent-primary hover:bg-accent-primary/90 text-bg-base font-bold",
          footerActionText: "text-text-muted",
          footerActionLink: "text-accent-primary hover:text-accent-primary/80 transition-colors",
        }
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
