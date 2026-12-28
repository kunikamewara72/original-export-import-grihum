import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer, WhatsApp, ThemeToggle } from "@/components/site-shell";
import { Assistant } from "@/components/assistant";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://grihumearthystudio.com"), title: { default: "Grihum Earthy Studio | Global Import & Export", template: "%s — Grihum Earthy Studio" }, description: "Connecting global markets through international import, export, commodity trade and product sourcing.", openGraph: { title: "Grihum Earthy Studio | Global Import & Export", description: "Connecting Global Markets. Creating Global Opportunities.", type: "website" }, robots: { index: true, follow: true } };
const themeInitScript = `try { var theme = localStorage.getItem("grihum-theme"); document.documentElement.dataset.theme = theme === "light" ? "light" : "dark"; } catch (_) { document.documentElement.dataset.theme = "dark"; }`;

export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en" data-theme="dark" suppressHydrationWarning><script dangerouslySetInnerHTML={{__html:themeInitScript}}/><body><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/><ThemeToggle/><WhatsApp/><Assistant/></body></html> }
