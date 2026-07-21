import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskTacklr — Stop forgetting. Start finishing.",
  description:
    "AI-powered accountability app with escalating reminders, financial stakes, and emotional intelligence so you actually follow through.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
