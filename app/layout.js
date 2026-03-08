import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CartProvider } from '@/context/CartContext';
import { CheckoutProvider } from '@/context/CheckoutContext';
import './globals.css';

export const metadata = {
  title: 'ShopEZ',
  description: 'Your one-stop destination for effortless online shopping.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <CheckoutProvider>
            <Navbar />
            {children}
            <Footer />
          </CheckoutProvider>
        </CartProvider>
      </body>
    </html>
  )
}
