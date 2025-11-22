export const metadata = {
  title: "Trading Checklist",
  description: "Strategy checklist for trading",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}