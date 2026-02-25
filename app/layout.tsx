import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { VisualEditorBridge } from "@/components/VisualEditorBridge";

export const metadata: Metadata = {
  title: "Coffee Shop - Fresh Brew, Warm Moments",
  description: "Experience the finest coffee crafted from premium beans in our cozy space",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <VisualEditorBridge />
        {children}
        <Script 
          src="https://readdy.ai/api/public/assistant/widget?projectId=e0546f32-6cac-4d12-be99-88a9edaaddcf"
          strategy="afterInteractive"
          mode="hybrid"
          voice-show-transcript="true"
          theme="light"
          size="compact"
          accent-color="#6F4E37"
          button-base-color="#3E2723"
          button-accent-color="#FFFFFF"
        />
      </body>
    </html>
  );
}
