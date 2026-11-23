import "./globals.css";
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import "@fontsource/martian-mono/400.css";
import "@fontsource/martian-mono/600.css";

export const metadata = {
  title: { default: "Flymatas Aviation Varsity", template: "%s | Flymatas Aviation Varsity" },
  description: "The travel and tour training school of Flymatas Travels & Tours. Visa, proof of funds, japa and travel career courses, fully online.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
