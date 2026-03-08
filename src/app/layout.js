import "./globals.css";
import Navbar from "@/components/common/Navbar";

export const metadata = {
  title: "ApnaGhar.pk | Pakistan's #1 Property Portal",
  description: "Buy, Rent and Sell properties in Pakistan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {/* Navbar yahan lagane se ye har page par dikhegi */}
        <Navbar />
        
        {/* Main content (baqi pages ka code) yahan load hoga */}
        {children}
      </body>
    </html>
  );
}