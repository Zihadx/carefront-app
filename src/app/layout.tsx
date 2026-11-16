import type { Metadata } from "next";
import "./globals.css";

import { AppProviders } from "@/app/providers";
import { SiteShell } from "@/components/layout/site-shell";

export const metadata: Metadata = {
  title: "CareFront — AI-Native Digital Front Door for Private Healthcare",
  description:
    "CareFront connects a premium patient experience with AI-assisted navigation, booking, and practice analytics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AppProviders>
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}
