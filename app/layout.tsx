import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TraitPrint — a real personality assessment, private by construction",
  description:
    "A five-minute Big Five work-style assessment built on the public-domain IPIP instrument: fifty properly scored statements, a written consulting-style report with strengths and watch-outs, a printable one-pager — and your answers never leave the browser."
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
