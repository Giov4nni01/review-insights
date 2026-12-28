import "./globals.css";

export const metadata = {
  title: "Review Insights",
  description: "Share your experience with our product.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
