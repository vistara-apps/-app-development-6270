    import "./theme.css";
    import "@coinbase/onchainkit/styles.css";
    import type { Metadata, Viewport } from "next";
    import "./globals.css";
    import { Providers } from "./providers";

    export const metadata: Metadata = {
      title: "ContentVault",
      viewport: {
        width: "device-width",
        initialScale: 1,
        maximumScale: 1,
      },
    };

    export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang="en">
          <body>
            <Providers>
              {children}
            </Providers>
          </body>
        </html>
      );
    }