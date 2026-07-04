import "./globals.css";

export const metadata = {
  title: "ORBIT WORKS — Ideas, Launched Properly",
  description:
    "We design and build websites, apps and SaaS products for founders and teams who'd rather ship something solid than something fast and forgettable.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
