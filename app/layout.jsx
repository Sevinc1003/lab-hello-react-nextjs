import "./globals.css";

export const metadata = {
  title: "The React Store",
  description: "Your one-stop shop for learning React",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}