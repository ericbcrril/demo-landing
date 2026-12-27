import "@/app/globals.css";

import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Estudio Nube Clara | Consultoría digital",
  description: "Consultoría digital ficticia para pequeños negocios de Latinoamérica.",
  openGraph: {
    type: "website",
    locale: "es_MX",
    title: "Estudio Nube Clara | Consultoría digital",
    description: "Consultoría digital ficticia para pequeños negocios.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
