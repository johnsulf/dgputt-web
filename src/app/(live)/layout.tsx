import type { Metadata } from "next";
import { DevDataBadge } from "@/app/components/layout/data-source";

export const metadata: Metadata = {
  title: "Live board - dgputt",
  robots: { index: false, follow: true },
};

export default function LiveLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-dvh bg-(--tv-page) text-(--tv-ink)">
      {children}
      <DevDataBadge />
    </div>
  );
}
