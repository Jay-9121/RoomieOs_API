import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Roomie OS", template: "%s | Roomie OS" },
  description: "A home base for shared living.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      {/* ColorZilla can add cz-shortcut-listen before React hydrates. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
