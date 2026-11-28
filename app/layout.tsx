import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "KEELWAY | Sea, port and road freight",
  description: "One team moving your containers by sea, through port and by road.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexMono.variable} h-full antialiased selection:bg-[#F2B33D] selection:text-[#061A2B]`}
    >
      <body className="min-h-full flex flex-col bg-[#061A2B] text-[#EEF1F2]">
        {children}
      </body>
    </html>
  );
}
