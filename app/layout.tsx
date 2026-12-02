import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aung-moe-hein-and-hnin-khet-cho.vercel.app"),
  title: "Aung Moe Hein & Hnin Khet Cho - Wedding Invitation",
  description:
    "စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဖိတ်ကြားလွှာ — မောင်အောင်မိုးဟိန်း နှင့် မနှင်းခက်ချို (၇.၁၂.၂၀၂၆၊ နန်းထိုက်သူ ဟိုတယ်၊ မကွေးမြို့)",
  openGraph: {
    title: "Aung Moe Hein & Hnin Khet Cho - Wedding Invitation",
    description:
      "စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဖိတ်ကြားလွှာ — မောင်အောင်မိုးဟိန်း နှင့် မနှင်းခက်ချို (၇.၁၂.၂၀၂၆၊ နန်းထိုက်သူ ဟိုတယ်၊ မကွေးမြို့)",
    url: "https://aung-moe-hein-and-hnin-khet-cho.vercel.app",
    siteName: "Aung Moe Hein & Hnin Khet Cho Wedding",
    images: [
      {
        url: "https://aung-moe-hein-and-hnin-khet-cho.vercel.app/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Aung Moe Hein & Hnin Khet Cho Wedding Invitation",
      },
    ],
    locale: "my_MM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aung Moe Hein & Hnin Khet Cho - Wedding Invitation",
    description:
      "စုလျားရစ်ပတ်ထိမ်းမြားမင်္ဂလာဖိတ်ကြားလွှာ — မောင်အောင်မိုးဟိန်း နှင့် မနှင်းခက်ချို",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}