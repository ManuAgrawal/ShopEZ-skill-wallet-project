import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        
        {/* Company Info */}
        <div className="footer-section">
          <Link href="/" className="footer-logo">ShopEZ</Link>
          <p className="footer-description">
            Your one-stop destination for effortless online shopping. Experience the future of retail with premium quality and swift deliveries.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="#">About Us</Link></li>
            <li><Link href="#">Shop Catalog</Link></li>
            <li><Link href="#">Terms & Conditions</Link></li>
            <li><Link href="#">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Help & Support */}
        <div className="footer-section">
          <h4 className="footer-title">Help & Support</h4>
          <ul className="footer-links">
            <li><Link href="#">FAQ</Link></li>
            <li><Link href="#">Track Order</Link></li>
            <li><Link href="#">Returns & Refunds</Link></li>
            <li><Link href="#">Shipping Info</Link></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h4 className="footer-title">Contact Us</h4>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>123 Commerce Avenue, Tech Park Building, Mumbai 400001, India</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+91 1800 123 4567</span>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>support@shopez.com</span>
            </li>
          </ul>
        </div>

      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} ShopEZ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
