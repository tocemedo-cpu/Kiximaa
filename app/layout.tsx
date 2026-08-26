import type { Metadata } from "next";
import "./identity.css";
import "./globals.css";
import "./brand-overrides.css";

export const metadata: Metadata = {
  title: "KIXIMA.NET | A fonte dos seus negócios",
  description: "O e-marketplace B2B que liga compradores a fornecedores e automatiza o ciclo de procurement do catálogo ao pagamento.",
  icons: { icon: "/kixima-mark.png", shortcut: "/kixima-mark.png", apple: "/kixima-mark.png" },
  openGraph: {
    title: "KIXIMA.NET — A fonte dos seus negócios",
    description: "Marketplace, procurement, conformidade fiscal e garantia transacional numa plataforma B2B nascida em Angola.",
    type: "website",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "KIXIMA.NET — A fonte dos seus negócios",
    description: "Marketplace, procurement, conformidade fiscal e garantia transacional numa plataforma B2B nascida em Angola.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-AO" data-brand="kixima"><body data-persona="corporate">{children}</body></html>;
}
