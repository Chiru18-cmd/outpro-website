import "./globals.css";

export const metadata = {
  title: "Outpro India",
  description: "Corporate Digital Presence Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}