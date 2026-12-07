import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import { AppContextProvider } from "@/context/AppContext";
import { site } from "@/config/site";
import "./globals.css";

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Tailored African Fashion`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Tailored African Fashion`,
    description: site.description,
    images: [{ url: "/images/hero/family-wide.jpg", width: 2000, height: 700 }],
  },
  twitter: { card: "summary_large_image" },
};

const clerkAppearance = {
  variables: {
    colorPrimary: "#141414",
    colorText: "#141414",
    colorTextSecondary: "#6b645d",
    colorBackground: "#FFFFFF",
    colorInputBackground: "#FFFFFF",
    colorDanger: "#b91c1c",
    borderRadius: "0px",
    fontFamily: "var(--font-sans)",
    fontSize: "14px",
  },
  elements: {
    card: "shadow-none border border-ink/10",
    headerTitle: "font-display text-3xl font-normal",
    formButtonPrimary:
      "bg-ink hover:bg-gold-dark text-[11px] font-semibold uppercase tracking-[0.18em] py-3",
    formFieldInput: "border-ink/20 focus:border-ink",
    footerActionLink: "text-ink underline underline-offset-4 hover:text-gold-dark",
    userButtonPopoverCard: "shadow-xl border border-ink/10",
    avatarBox: "h-7 w-7",
  },
};

export const viewport = {
  themeColor: "#141414",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider afterSignOutUrl="/" appearance={clerkAppearance}>
      <html lang="en" className={`${sans.variable} ${display.variable}`}>
        <body className="font-sans selection:bg-gold selection:text-white">
          <AppContextProvider>
            {children}
            <Toaster
              position="top-center"
              toastOptions={{
                style: { borderRadius: 0, background: "#141414", color: "#FAF7F2", fontSize: 13 },
              }}
            />
          </AppContextProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
