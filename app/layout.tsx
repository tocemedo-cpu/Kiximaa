import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
<<<<<<< HEAD
  title: "KIXIMA.NET | The state of the art do procurement à execução",
  description: "E-marketplace B2B Source-to-Pay, nascido em Angola e preparado para África.",
  icons: { icon: "/kixima-mark.png", shortcut: "/kixima-mark.png", apple: "/kixima-mark.png" },
  openGraph: { title: "KIXIMA.NET | The state of the art do procurement à execução", description: "E-marketplace B2B Source-to-Pay, nascido em Angola e preparado para África.", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "KIXIMA.NET | The state of the art do procurement à execução", description: "E-marketplace B2B Source-to-Pay, nascido em Angola e preparado para África.", images: ["/og.png"] },
=======
  title: "KIXIMA.NET | A fonte que liga negócios",
  description: "Marketplace B2B africano que liga compradores a fornecedores qualificados num ecossistema seguro, transparente e auditável.",
  icons: { icon: "/kixima-mark.png", shortcut: "/kixima-mark.png", apple: "/kixima-mark.png" },
  openGraph: { title: "KIXIMA.NET | A fonte que liga negócios", description: "Procurement garantido, fornecedores qualificados e oportunidades ligadas.", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "KIXIMA.NET | A fonte que liga negócios", description: "Procurement garantido, fornecedores qualificados e oportunidades ligadas.", images: ["/og.png"] },
>>>>>>> 1838bd244236e7a3a4dcc6df105524b0ca84d990
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-AO"><body>{children}</body></html>;
}
