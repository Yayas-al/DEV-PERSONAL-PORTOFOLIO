import "./globals.css";

export const metadata = {
  title: "Muhamad Nuryasin | Digital Marketing Portfolio",
  description: "Digital Marketing & Full-Stack Growth Portfolio",
  icons: {
    icon: "/LOGI.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
