import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "এআই বায়ুদূষণ উৎস নির্ধারণ ও প্রয়োগ প্ল্যাটফর্ম",
  description:
    "বাংলাদেশের জন্য উপস্থাপনা-প্রস্তুত বায়ুদূষণ উৎস নির্ধারণ ও প্রয়োগ ড্যাশবোর্ড।"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
