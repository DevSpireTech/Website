import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { MainNavbar } from "@/components/ui/main-navbar"
import { ThemeHotkeyListener } from "@/components/ui/theme-hotkey-listener"

export const metadata: Metadata = {
  title: "DevSpire - Modern Software Engineering & Testing",
  description: "Modern Software testing reimagined and full-stack engineering solutions.",
  icons: {
    icon: "/dark-logo-favicon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MainNavbar />
          {children}
          <ThemeHotkeyListener />
        </ThemeProvider>
      </body>
    </html>
  )
}
