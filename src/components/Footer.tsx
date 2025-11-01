import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Affordable CustomEHR
            </h3>
            <p className="text-sm text-muted-foreground">
              Custom EHR & Practice Management Solutions for Growing Clinics
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/features" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Solo Practice</li>
              <li className="text-sm text-muted-foreground">Group Practice</li>
              <li className="text-sm text-muted-foreground">Enterprise</li>
              <li className="text-sm text-muted-foreground">Telehealth</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-accent" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-accent" />
                <span>info@customehr.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                <span>Healthcare Plaza, Suite 200</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Affordable CustomEHR. All rights reserved. HIPAA Compliant.</p>
        </div>
      </div>

      {/* Floating Contact Us Button */}
      <Link
        to="/contact"
        className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-primary to-accent text-white rounded-full px-5 py-3 shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-3"
        aria-label="Contact Us"
        style={{ borderRadius: '9999px' }}
      >
        {/* Chat bubble icon with tail pointing bottom-left */}
        <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main chat bubble */}
          <path
            d="M20 2H4C2.9 2 2 2.9 2 4V16C2 17.1 2.9 18 4 18H8L10 20L12 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"
            fill="white"
          />
          {/* Tail pointing bottom-left */}
          <path
            d="M4 18L8 22L8 18H4Z"
            fill="white"
          />
          {/* Two horizontal lines inside chat bubble (like equals sign or text lines) - subtle gray for visibility on white */}
          <rect x="6" y="8.5" width="10" height="1.5" rx="0.75" fill="#6B7280"/>
          <rect x="6" y="12.5" width="10" height="1.5" rx="0.75" fill="#6B7280"/>
        </svg>
        <span className="text-sm font-medium whitespace-nowrap">Contact Us</span>
      </Link>
    </footer>
  );
};

export default Footer;
