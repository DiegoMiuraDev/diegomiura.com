import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileWhatsAppBar } from "@/components/MobileWhatsAppBar";
import { site } from "@/lib/content";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diegomiura.com.br"),
  title: {
    default: `${site.name} — Integrações de CRM, dados e IA`,
    template: `%s · ${site.name}`,
  },
  description: site.shortBio,
  openGraph: {
    title: `${site.name} — Integrações de CRM, dados e IA`,
    description: site.shortBio,
    locale: "pt_BR",
    type: "website",
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Integrações de CRM, dados e IA`,
    description: site.shortBio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileWhatsAppBar />
      </body>
    </html>
  );
}
