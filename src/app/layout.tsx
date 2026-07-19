import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { PwaRegister } from "@/components/pwa-register";
import { AuthProvider } from "@/lib/auth-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-var",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif-var",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://hanyu.academy"),
  title: {
    default: "HanYu Academy — Academia intensiva de chino mandarín",
    template: "%s · HanYu Academy",
  },
  description:
    "Aprende chino mandarín con la estructura de una academia privada y la atención de un profesor particular. Itinerario HSK completo, repetición espaciada, escritura de caracteres y laboratorio de pronunciación.",
  keywords: ["aprender chino", "chino mandarín", "HSK", "hanzi", "pinyin", "academia de chino"],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "HanYu Academy",
    title: "HanYu Academy — Academia intensiva de chino mandarín",
    description:
      "Del nivel cero al dominio profesional: itinerario HSK, profesor virtual, repetición espaciada y escritura de caracteres.",
  },
  twitter: {
    card: "summary_large_image",
    title: "HanYu Academy",
    description: "Academia intensiva de chino mandarín, de cero a dominio profesional.",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#f7f4ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="scholar" data-fontsize="md" suppressHydrationWarning>
      <body className={`${inter.variable} ${serif.variable} antialiased`}>
        <AuthProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthProvider>
        <PwaRegister />
      </body>
    </html>
  );
}
