import "./globals.css";

export const metadata = {
  title: "Qualidades de um bom dev",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
