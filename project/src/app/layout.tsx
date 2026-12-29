import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stage 7 Two-User Execution QA",
  description: "Smoke test for two-account, two-Terminal task execution in the Stage 7 QA project.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
